#!/usr/bin/env node
// =============================================================================
// ALTA DE UN CLIENTE REAL que antes fue mockup (encargo docs/encargos/2026-11-10-odonnell-alta-real.md, Fase 1).
// Primer uso: O'Donnell (ODOCK). Sirve igual para CLEPSA. Lo ejecuta una persona en staging (CLAUDE.md §1 y §9);
// Claude Code lo prueba solo en el stack local.
//
// Se corre desde la raíz del repositorio, con el entorno del destino y un archivo de datos que NO se versiona
// (lleva correos reales):
//
//   node --env-file=.env.staging.local scripts/alta/alta-cliente-real.mjs --destino staging \
//        --credenciales .credenciales-demo/seed-ewgnvjtjhvdltvkopptn.json --datos ~/Downloads/odonnell-alta/datos.json \
//        --paso <tenant|usuarios|reportes|solicitudes|verificar> [--aplicar]
//
// Usuarios: `usuarios_origen` en los datos. «mockup» (O'Donnell, decisión de Esteban del 10/11/2026): el tenant real
// usa las cuentas del mockup, con las mismas contraseñas; el paso «usuarios» las traslada. «invitacion»: Esteban las da
// de alta desde /admin/usuarios. Las consecuencias de usar cuentas del mockup y la transición a correos reales están en
// el encargo (§5.4) y en `consecuencias_cuentas_mockup` de los datos; cada traslado las deja en la bitácora con su fecha.
//
// Pasos (cada uno revisa sin escribir; con --aplicar pide escribir el ref y escribe):
//   tenant     1. el mockup: slug y prefijo nuevos (p. ej. odonnell-demo / ODND), nombre visible «<nombre> (demo)» y
//                 activo = false; sin borrar nada (el nombre, para que no se repita con el del real en listas y fotos);
//              2. el tenant real: es_demo = false, nombre, slug y prefijo del real, banderas y topes de los datos
//                 (vitrina apagada, lectura y generador según el contrato), áreas;
//              3. el Perfil: identidad, fideicomiso, forma de referencia y sector SASB (solo campos que existen en el
//                 destino; los demás los captura la emisora).
//              Después, Esteban sube el logo desde /admin/clientes.
//   usuarios   con `usuarios_origen` = «mockup»: traslada al tenant real las cuentas del mockup que listan los datos
//              (perfiles_usuario.tenant_id; rol y área se conservan, y el área tiene que ser del cliente). No toca auth:
//              correo y contraseña siguen igual. Con «invitacion», solo revisa: las altas se hacen en /admin/usuarios
//              (invitación de un solo uso; la persona fija su contraseña).
//   reportes   el reporte del año base desde la plantilla «con rubros», SIN escena (sin evidencias, capturas, fechas
//              ni estados que no sean «pendiente»), con responsables por área; y el reporte siguiente vacío. El área de
//              cada renglón: la de `mueve` (patrón del título → área, las reasignaciones del mockup) o, si no casa, la
//              de `mapa_areas` (hallazgo del 11/12/2026: sin `mueve`, O'Donnell dejó dos áreas en 0). Año de
//              adopción y alivios de los datos; la declaración de cumplimiento (con o sin reserva y su texto tal cual
//              lo publicó la emisora) si los datos la traen y el destino tiene sus columnas (v46).
//   solicitudes las de `solicitudes_extra` (fuera de la plantilla, p. ej. las políticas que el área sube por el portal):
//              en su reporte, área y orden, con el responsable del área y sus enlaces GRI/SASB/NIS por código exacto del
//              catálogo; bitácora «solicitud_creada». Una que ya existe solo recibe los enlaces que le falten.
//              La declaración de cumplimiento puede traer `declaracion_cumplimiento_fuente` (p. ej. texto literal de la
//              BMV); va al detalle del evento de creación del reporte.
//   verificar  solo lectura: todo lo anterior, con ✓/✗, más los usuarios esperados por área; en el reporte desde la
//              plantilla, ninguna área del cliente con 0 solicitudes y cada «mueve» en su área.
//
// Sesión del staff del seed (admin@irstrat.example), como el panel: RLS activo. Bitácora con los mismos eventos que
// las acciones del panel. Idempotente: lo que ya está como dicen los datos no se toca. No imprime contraseñas,
// llaves ni URL de base. Correos: solo cuántos, salvo las cuentas del mockup (@…example, de utilería), que se nombran.
// =============================================================================
import fs from "node:fs";
import path from "node:path";
import readline from "node:readline/promises";
import { createRequire } from "node:module";

const req = createRequire(path.join(process.cwd(), "package.json"));
const { createClient } = req("@supabase/supabase-js");

const DESTINOS = {
  staging: { ref: "ewgnvjtjhvdltvkopptn", prueba: (u) => u.includes("ewgnvjtjhvdltvkopptn") },
  local: { ref: "local", prueba: (u) => /^http:\/\/(127\.0\.0\.1|localhost):54321/.test(u) },
};
const STAFF = "admin@irstrat.example";
const SCRIPT = "alta-cliente-real.mjs";
// Campos del Perfil que el guion escribe, si existen en el destino (los de fideicomiso llegan con v42).
const CAMPOS_PERFIL = ["denominacion_formal", "nombre_corto", "forma_de_referencia", "tipo_instrumento", "clave_cotizacion", "fiduciario", "numero_fideicomiso", "fideicomitente", "administrador_patrimonio", "sector_sasb"];
// Opciones de «Tipo de Instrumento» del Formato electrónico (fila 7 de la plantilla). Copia de INSTRUMENTOS_FORMATO
// (lib/perfil-emisor.ts), porque el guion corre sin TypeScript; e2e-declaracion-y-forma comprueba que son iguales.
const INSTRUMENTOS = ["Acciones", "Deuda Largo Plazo", "Deuda Corto plazo", "Sociedad Anónima Promotora de Inversión Bursátil", "Fideicomisos sobre bienes distintos de acciones", "Certificados Bursátiles Fiduciarios de Desarrollo (CKD)", "Certificados Bursátiles Fiduciarios Inmobiliarios (CERPI)", "Certificados Bursátiles Fiduciarios de Proyectos de Inversión (FIBRA)", "Certificados Bursátiles Fiduciarios de Inversión en Energia e Infraestructura  (FIBRAE)"];

const argv = process.argv.slice(2);
const opcion = (n) => { const i = argv.indexOf(n); return i === -1 ? null : argv[i + 1]; };
const destino = opcion("--destino");
const paso = opcion("--paso");
const aplicar = argv.includes("--aplicar");
const salir = (m) => { console.error(`✗ ${m}`); process.exit(2); };
const cfg = DESTINOS[destino];
if (!cfg || !["tenant", "usuarios", "reportes", "solicitudes", "verificar"].includes(paso)) salir("Uso: --destino <staging|local> --datos <archivo> --paso <tenant|usuarios|reportes|solicitudes|verificar> [--credenciales <archivo>] [--aplicar]");
if (paso === "verificar" && aplicar) salir("«verificar» es de solo lectura: sin --aplicar.");
const URL_SB = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const ANON = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";
if (!cfg.prueba(URL_SB) || (destino !== "staging" && URL_SB.includes(DESTINOS.staging.ref))) salir(`NEXT_PUBLIC_SUPABASE_URL no es la de ${destino}.`);
if (!ANON) salir("Falta NEXT_PUBLIC_SUPABASE_ANON_KEY en el entorno.");

// --- Datos del cliente ------------------------------------------------------------------------------------------
const archivoDatos = opcion("--datos");
if (!archivoDatos || !fs.existsSync(archivoDatos)) salir("Falta --datos <archivo> (no se versiona: lleva correos reales).");
const D = JSON.parse(fs.readFileSync(archivoDatos, "utf8"));
const pendientes = JSON.stringify(D).match(/CONFIRMAR[^"]*/g) ?? [];
if (pendientes.length) salir(`El archivo de datos tiene ${pendientes.length} valor(es) por confirmar («CONFIRMAR»). Complétalos antes de correr.`);
for (const k of ["mockup", "tenant", "areas", "perfil", "plantilla", "mapa_areas", "responsables", "reportes", "usuarios"]) if (D[k] == null) salir(`Al archivo de datos le falta «${k}».`);
if (!INSTRUMENTOS.includes(D.perfil.tipo_instrumento)) salir(`tipo_instrumento no es una opción del Formato: ${D.perfil.tipo_instrumento}`);
if (D.tenant.slug !== D.mockup.slug && D.mockup.nuevo_slug == null) salir("Datos incoherentes: mockup y real.");
for (const a of Object.values(D.mapa_areas)) if (!D.areas.includes(a)) salir(`mapa_areas lleva «${a}», que no está en «areas».`);
for (const a of Object.keys(D.responsables)) if (!D.areas.includes(a)) salir(`responsables lleva «${a}», que no está en «areas».`);
// `mueve` (hallazgo del 11/12/2026): las reasignaciones del mockup, por título, después de `mapa_areas`. Sin ellas, en
// O'Donnell, Desarrollo y Construcción y Comercialización quedaron en 0. Texto literal del título (no regex), sin mayúsculas.
if (D.mueve != null && !Array.isArray(D.mueve)) salir("«mueve» es una lista de { re, area }.");
const MUEVE = (D.mueve ?? []).map((m) => {
  if (typeof m?.re !== "string" || !m.re || !D.areas.includes(m.area)) salir(`mueve: cada entrada lleva «re» y un «area» de «areas» (${JSON.stringify(m)}).`);
  return { ...m, rx: new RegExp(m.re.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i") };
});
/** Área de un renglón de la plantilla: la de `mueve` si su título casa con alguna; si no, la de `mapa_areas`. */
const areaDe = (it) => MUEVE.find((m) => m.rx.test(it.titulo))?.area ?? D.mapa_areas[it.area_asignada];
for (const u of D.usuarios) if (u.area && !D.areas.includes(u.area)) salir(`Un usuario trae un área que no está en «areas» (${u.area}).`);
if (!["mockup", "invitacion"].includes(D.usuarios_origen)) salir("usuarios_origen tiene que ser «mockup» o «invitacion».");
const DESDE_MOCKUP = D.usuarios_origen === "mockup";
if (DESDE_MOCKUP) {
  // Las cuentas del mockup son de utilería (@<slug>.example) y las consecuencias de usarlas tienen fecha de decisión.
  if (!D.usuarios.every((u) => /\.example$/i.test(u.email))) salir("Con usuarios_origen = «mockup», todas las cuentas son las del mockup (@…example).");
  const c = D.consecuencias_cuentas_mockup;
  if (!c?.fecha_decision || !Array.isArray(c.consecuencias) || !c.consecuencias.length || !c.transicion_correos_reales) salir("Con usuarios_origen = «mockup», los datos llevan consecuencias_cuentas_mockup (fecha_decision, consecuencias y transicion_correos_reales).");
}
// `solicitudes_extra` (planigrupo-alta-real, 11/12/2026): solicitudes fuera de la plantilla (p. ej. las políticas que sube
// el área por el portal), con sus códigos GRI/SASB/NIS copiados tal cual del catálogo.
const EXTRA = D.solicitudes_extra ?? [];
if (!Array.isArray(EXTRA)) salir("«solicitudes_extra» es una lista.");
for (const x of EXTRA) {
  if (!x?.titulo || !Number.isInteger(x.ejercicio) || !Number.isInteger(x.orden) || !D.areas.includes(x.area)) salir(`solicitudes_extra: cada una lleva titulo, ejercicio, orden y un «area» de «areas» (${x?.titulo ?? "?"}).`);
  if (!D.reportes.some((r) => r.ejercicio === x.ejercicio)) salir(`solicitudes_extra «${x.titulo}»: no hay reporte ${x.ejercicio} en los datos.`);
  if (!Array.isArray(x.codigos) || !x.codigos.length) salir(`solicitudes_extra «${x.titulo}»: falta «codigos».`);
}
if (new Set(EXTRA.map((x) => `${x.ejercicio}|${x.titulo}`)).size !== EXTRA.length) salir("solicitudes_extra: títulos repetidos en un mismo reporte.");
for (const r of D.reportes) if (r.declaracion_cumplimiento != null && !["sin_reserva", "con_reserva"].includes(r.declaracion_cumplimiento)) salir(`Reporte ${r.ejercicio}: declaracion_cumplimiento es «sin_reserva» o «con_reserva».`);

// --- Sesión ------------------------------------------------------------------------------------------------------
let password;
if (destino === "staging") {
  const credArch = opcion("--credenciales");
  if (!credArch) salir("En staging hace falta --credenciales (contraseña del staff del seed).");
  password = JSON.parse(fs.readFileSync(credArch, "utf8"))[STAFF]?.password;
} else password = fs.readFileSync(path.join(process.cwd(), "supabase/seed.sql"), "utf8").match(/crypt\('([^']+)'/)?.[1];
if (!password) salir(`No se encontró la contraseña de ${STAFF}.`);
const db = createClient(URL_SB, ANON, { auth: { persistSession: false } });
const { data: sesion, error: eLogin } = await db.auth.signInWithPassword({ email: STAFF, password });
if (eLogin) salir(`No se pudo abrir la sesión de ${STAFF}.`);
const { data: yo } = await db.from("perfiles_usuario").select("id, rol, tenant_id").eq("id", sesion.user.id).single();
if (!yo || yo.tenant_id !== null) salir(`${STAFF} no es staff en ${destino}.`);
console.log(`Destino: ${destino} · sesión de ${STAFF} (rol ${yo.rol}) · paso «${paso}» · ${aplicar ? "APLICAR" : "revisar, sin escribir"}`);

const leer = (r, que) => { if (r.error) salir(`${que}: ${r.error.message}`); return r.data; };
const log = async (tenantId, accion, entidad, entidadId, detalle) => {
  const { error } = await db.rpc("fn_log_evento", { p_tenant_id: tenantId, p_usuario_id: yo.id, p_accion: accion, p_entidad: entidad, p_entidad_id: entidadId, p_detalle: { ...detalle, via: SCRIPT } });
  if (error) salir(`bitácora (${accion}): ${error.message}`);
};
const confirmar = async (que) => {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const r = (await rl.question(`\nEscribe el ref de ${destino} para ${que}: `)).trim();
  rl.close();
  if (r !== cfg.ref) salir("No coincide; no se escribió nada.");
};
const fallas = [];
const ok = (c, m) => { if (!c) fallas.push(m); console.log(`  ${c ? "✓" : "✗"} ${m}`); };
const igual = (a, b) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null);
/** Nombre visible del mockup retirado: «<nombre> (demo)», sin duplicar el sufijo. */
const nombreDemo = (n) => (/ \(demo\)$/.test(n) ? n : `${n} (demo)`);

// Estado actual ----------------------------------------------------------------------------------------------------
const COLS_TENANT = "id, nombre, slug, prefijo_folio, activo, es_demo, vitrina_habilitada, lectura_evidencias_activa, generador_activo, staff_puede_cargar, generaciones_mes_max, lecturas_mes_max";
const porSlug = async (slug) => leer(await db.from("tenants").select(COLS_TENANT).eq("slug", slug).maybeSingle(), "tenant");
const porPrefijo = async (p) => leer(await db.from("tenants").select("id, slug").eq("prefijo_folio", p).maybeSingle(), "tenant por prefijo");
const columnasPerfil = async () => {
  // Qué campos del Perfil existen en el destino (los de fideicomiso llegan con v42; los de efectos financieros, con v44).
  const r = await db.from("perfil_emisor").select(CAMPOS_PERFIL.join(", ")).limit(1);
  if (!r.error) return CAMPOS_PERFIL;
  return CAMPOS_PERFIL.filter((c) => !new RegExp(`\\b${c}\\b`).test(r.error.message));
};
const bandera = (t) => ({
  activo: true, es_demo: false,
  vitrina_habilitada: D.tenant.vitrina_habilitada, lectura_evidencias_activa: D.tenant.lectura_evidencias_activa,
  generador_activo: D.tenant.generador_activo, staff_puede_cargar: D.tenant.staff_puede_cargar,
  generaciones_mes_max: D.tenant.generaciones_mes_max, lecturas_mes_max: D.tenant.lecturas_mes_max,
  ...(t ? {} : {}),
});

// =================================================================================================================
// Paso «tenant»
// =================================================================================================================
async function pasoTenant() {
  // El mockup: por su slug nuevo (ya renombrado) o por el original solo si es de demostración. El slug original,
  // después del alta, es del tenant real.
  const renombrado = await porSlug(D.mockup.nuevo_slug);
  const original = await porSlug(D.mockup.slug);
  if (renombrado && !renombrado.es_demo) salir(`«${renombrado.slug}» existe y NO es de demostración: no es el mockup. No se toca.`);
  const mock = renombrado ?? (original?.es_demo ? original : null);
  const mockRenombrado = !!renombrado;
  const mockNombreDemo = mock ? nombreDemo(mock.nombre) : null;
  const mockPendiente = !!mock && (!mockRenombrado || mock.activo || mock.nombre !== mockNombreDemo);
  console.log("\n1. Mockup");
  if (!mock) console.log(`  · no hay mockup «${D.mockup.slug}» de demostración ni «${D.mockup.nuevo_slug}»: nada que renombrar`);
  else if (!mockPendiente) console.log(`  · ya renombrado y desactivado: «${mock.nombre}» · ${mock.slug} / ${mock.prefijo_folio}`);
  else console.log(`  · «${mock.nombre}» · ${mock.slug} / ${mock.prefijo_folio} · demo=${mock.es_demo} · activo=${mock.activo} → «${mockNombreDemo}» · ${D.mockup.nuevo_slug} / ${D.mockup.nuevo_prefijo} · activo=false`);
  const choquePrefijoMock = await porPrefijo(D.mockup.nuevo_prefijo);
  if (choquePrefijoMock && choquePrefijoMock.id !== mock?.id) salir(`El prefijo ${D.mockup.nuevo_prefijo} ya lo usa «${choquePrefijoMock.slug}».`);

  console.log("\n2. Tenant real");
  const real = original && !original.es_demo ? original : null;
  const objetivo = { nombre: D.tenant.nombre, slug: D.tenant.slug, prefijo_folio: D.tenant.prefijo, ...bandera(true) };
  if (real) {
    if (real.es_demo) salir(`«${real.slug}» es de demostración: el real no puede reusarlo.`);
    const difs = Object.entries(objetivo).filter(([k, v]) => !igual(real[k], v)).map(([k]) => k);
    console.log(`  · ya existe «${real.slug}»${difs.length ? ` · por ajustar: ${difs.join(", ")}` : " · como dicen los datos"}`);
  } else console.log(`  · se crea «${D.tenant.slug}» / ${D.tenant.prefijo} · es_demo=false · vitrina=${D.tenant.vitrina_habilitada} · lectura=${D.tenant.lectura_evidencias_activa} · generador=${D.tenant.generador_activo} · carga por IRStrat=${D.tenant.staff_puede_cargar} · topes ${D.tenant.generaciones_mes_max}/${D.tenant.lecturas_mes_max}`);
  const areasYa = real ? leer(await db.from("areas_tenant").select("nombre").eq("tenant_id", real.id), "áreas").map((a) => a.nombre) : [];
  const areasNuevas = D.areas.filter((a) => !areasYa.includes(a));
  console.log(`  · áreas: ${D.areas.length} (${areasNuevas.length} por crear)`);

  console.log("\n3. Perfil");
  const cols = await columnasPerfil();
  const faltan = CAMPOS_PERFIL.filter((c) => !cols.includes(c));
  if (faltan.length) console.log(`  ⚠ el destino no tiene ${faltan.join(", ")}: esos campos se omiten`);
  const perfilYa = real ? leer(await db.from("perfil_emisor").select(cols.join(", ")).eq("tenant_id", real.id).maybeSingle(), "perfil") : null;
  const perfilObjetivo = Object.fromEntries(cols.filter((c) => D.perfil[c] !== undefined).map((c) => [c, D.perfil[c]]));
  const perfilDifs = Object.keys(perfilObjetivo).filter((k) => !igual(perfilYa?.[k], perfilObjetivo[k]));
  console.log(`  · ${Object.keys(perfilObjetivo).length} campos (${perfilDifs.length} por escribir): ${Object.keys(perfilObjetivo).join(", ")}`);

  const hayQueHacer = mockPendiente || !real || areasNuevas.length || perfilDifs.length || (real && Object.entries(objetivo).some(([k, v]) => !igual(real[k], v)));
  if (!aplicar) { console.log(`\nRevisión terminada${hayQueHacer ? "" : ": nada que hacer"}. Nada se escribió.`); return; }
  if (!hayQueHacer) { console.log("\nNada que hacer: todo está como dicen los datos."); return; }
  await confirmar(`renombrar y desactivar el mockup y dar de alta «${D.tenant.slug}»`);

  if (mockPendiente && (!mockRenombrado || mock.activo)) {
    const r = await db.from("tenants").update({ slug: D.mockup.nuevo_slug, prefijo_folio: D.mockup.nuevo_prefijo, activo: false }).eq("id", mock.id);
    if (r.error) salir(`mockup: ${r.error.message}`);
    await log(mock.id, "tenant_desactivado", "tenants", mock.id, { nombre: mock.nombre, slug_anterior: mock.slug, slug: D.mockup.nuevo_slug, prefijo_anterior: mock.prefijo_folio, prefijo_folio: D.mockup.nuevo_prefijo, motivo: `El mockup se retira: ${D.tenant.nombre} pasa a cliente real; se conserva sin borrar.` });
    console.log(`  ✓ mockup → ${D.mockup.nuevo_slug} / ${D.mockup.nuevo_prefijo}, inactivo`);
  }
  if (mockPendiente && mock.nombre !== mockNombreDemo) {
    const r = await db.from("tenants").update({ nombre: mockNombreDemo }).eq("id", mock.id);
    if (r.error) salir(`nombre del mockup: ${r.error.message}`);
    await log(mock.id, "tenant_renombrado", "tenants", mock.id, { nombre_anterior: mock.nombre, nombre: mockNombreDemo, motivo: `El mockup lleva «(demo)» para no repetir el nombre de ${D.tenant.nombre}, cliente real.` });
    console.log(`  ✓ mockup «${mock.nombre}» → «${mockNombreDemo}»`);
  }
  let t = real ?? (await porSlug(D.tenant.slug));
  if (!t) {
    const r = await db.from("tenants").insert({ nombre: D.tenant.nombre, slug: D.tenant.slug, prefijo_folio: D.tenant.prefijo, activo: true }).select(COLS_TENANT).single();
    if (r.error) salir(`tenant real: ${r.error.message}`);
    t = r.data;
    await log(t.id, "tenant_creado", "tenants", t.id, { nombre: t.nombre, slug: t.slug, prefijo_folio: t.prefijo_folio, es_demo: false, motivo: "Alta de cliente real (antes mockup)." });
    console.log(`  ✓ tenant real «${t.slug}»`);
  }
  const ajustes = Object.fromEntries(Object.entries(objetivo).filter(([k, v]) => !igual(t[k], v) && !["slug", "prefijo_folio", "es_demo"].includes(k)));
  if (Object.keys(ajustes).length) {
    const r = await db.from("tenants").update(ajustes).eq("id", t.id);
    if (r.error) salir(`banderas: ${r.error.message}`);
    for (const [k, v] of Object.entries(ajustes)) {
      const accion = { generador_activo: v ? "tenant_generador_habilitado" : "tenant_generador_deshabilitado", lectura_evidencias_activa: v ? "tenant_lectura_evidencias_habilitada" : "tenant_lectura_evidencias_deshabilitada", staff_puede_cargar: v ? "tenant_carga_staff_habilitada" : "tenant_carga_staff_deshabilitada" }[k];
      if (accion) await log(t.id, accion, "tenants", t.id, { nombre: t.nombre, motivo: "Alta de cliente real: bandera según contrato." });
    }
    console.log(`  ✓ banderas y topes: ${Object.keys(ajustes).join(", ")}`);
  }
  if (areasNuevas.length) {
    const r = await db.from("areas_tenant").insert(areasNuevas.map((nombre) => ({ tenant_id: t.id, nombre, orden: D.areas.indexOf(nombre) })));
    if (r.error) salir(`áreas: ${r.error.message}`);
    for (const nombre of areasNuevas) await log(t.id, "area_creada", "areas_tenant", null, { nombre });
    console.log(`  ✓ ${areasNuevas.length} áreas`);
  }
  if (perfilDifs.length) {
    const fila = { tenant_id: t.id, ...perfilObjetivo, actualizado_por: yo.id, actualizado_en: new Date().toISOString() };
    const r = await db.from("perfil_emisor").upsert(fila, { onConflict: "tenant_id" });
    if (r.error) salir(`perfil: ${r.error.message}`);
    await log(t.id, "perfil_emisor_actualizado", "perfil_emisor", t.id, { seccion: "identidad", campos: perfilDifs });
    console.log(`  ✓ Perfil: ${perfilDifs.join(", ")}`);
  }
  console.log(`\n✓ Paso «tenant» aplicado. Sigue: «--paso usuarios»${DESDE_MOCKUP ? "" : " (las altas, por invitación desde el panel)"} y el logo desde el panel; después «--paso reportes».`);
}

// =================================================================================================================
// Paso «usuarios»
// =================================================================================================================
async function pasoUsuarios() {
  const t = await porSlug(D.tenant.slug);
  if (!t || t.es_demo) salir(`No existe el tenant real «${D.tenant.slug}»: corre antes «--paso tenant».`);
  const enReal = leer(await db.from("perfiles_usuario").select("id, email, nombre, rol, area, activo").eq("tenant_id", t.id), "usuarios del real");
  if (!DESDE_MOCKUP) {
    const faltan = D.usuarios.filter((u) => !enReal.some((x) => x.email?.toLowerCase() === u.email.toLowerCase()));
    console.log(`\nUsuarios por invitación: ${D.usuarios.length - faltan.length} de ${D.usuarios.length} dados de alta en el panel. Este paso no escribe con «invitacion».`);
    return;
  }
  const mock = await porSlug(D.mockup.nuevo_slug);
  if (!mock || !mock.es_demo) salir(`No existe el mockup renombrado «${D.mockup.nuevo_slug}» de demostración: corre antes «--paso tenant».`);
  const enMock = leer(await db.from("perfiles_usuario").select("id, email, nombre, rol, area, activo").eq("tenant_id", mock.id), "usuarios del mockup");
  const areasReal = leer(await db.from("areas_tenant").select("nombre").eq("tenant_id", t.id), "áreas").map((a) => a.nombre);
  const C = D.consecuencias_cuentas_mockup;
  console.log(`\nCuentas del mockup «${mock.slug}» al tenant real «${t.slug}» (decisión del ${C.fecha_decision}): ${D.usuarios.length} en los datos`);
  const plan = [];
  for (const u of D.usuarios) {
    const correo = u.email.toLowerCase();
    const ya = enReal.find((x) => x.email?.toLowerCase() === correo);
    const de = enMock.find((x) => x.email?.toLowerCase() === correo);
    const x = ya ?? de;
    if (!x) { console.log(`  ✗ ${u.email}: no está ni en el mockup ni en el real`); salir(`Falta la cuenta ${u.email}: no se escribe nada.`); }
    if (x.rol !== u.rol) salir(`${u.email}: rol «${x.rol}» en la base y «${u.rol}» en los datos.`);
    if (x.area != null && !areasReal.includes(x.area)) salir(`${u.email}: su área «${x.area}» no es un área del tenant real.`);
    if (u.area !== undefined && (u.area ?? null) !== (x.area ?? null)) salir(`${u.email}: área «${x.area}» en la base y «${u.area}» en los datos.`);
    if (!x.activo) salir(`${u.email}: la cuenta está desactivada en el mockup; reactívala o quítala de los datos.`);
    if (ya) console.log(`  ✓ ${u.email} · ${x.rol}${x.area ? ` · ${x.area}` : ""}: ya en el real`);
    else { plan.push(de); console.log(`  → ${u.email} · ${x.rol}${x.area ? ` · ${x.area}` : ""}: se traslada`); }
  }
  const quedan = enMock.filter((x) => !D.usuarios.some((u) => u.email.toLowerCase() === x.email?.toLowerCase()));
  if (quedan.length) console.log(`  · ${quedan.length} cuenta(s) del mockup que los datos no listan: se quedan en el mockup`);
  if (!aplicar) { console.log(`\nRevisión terminada: ${plan.length} cuenta(s) por trasladar. Nada se escribió.`); return; }
  if (!plan.length) { console.log("\nNada que hacer: las cuentas ya están en el tenant real."); return; }
  await confirmar(`trasladar ${plan.length} cuenta(s) del mockup a «${t.slug}»`);
  for (const x of plan) {
    const r = await db.from("perfiles_usuario").update({ tenant_id: t.id }).eq("id", x.id).eq("tenant_id", mock.id).select("id");
    if (r.error || r.data?.length !== 1) salir(`${x.email}: ${r.error?.message ?? `${r.data?.length ?? 0} filas`}. Lo anterior quedó trasladado; corre de nuevo sin --aplicar.`);
    const detalle = { nombre: x.nombre, email: x.email, rol: x.rol, area: x.area, tenant_origen: mock.slug, tenant_destino: t.slug, fecha_decision: C.fecha_decision, motivo: C.motivo, consecuencias: C.consecuencias, transicion_correos_reales: C.transicion_correos_reales };
    await log(t.id, "usuario_trasladado", "perfiles_usuario", x.id, detalle);
    await log(mock.id, "usuario_trasladado", "perfiles_usuario", x.id, detalle);
    console.log(`  ✓ ${x.email}`);
  }
  console.log(`\n✓ Paso «usuarios» aplicado: ${plan.length} cuenta(s) en «${t.slug}», con las mismas contraseñas. Sigue: «--paso reportes».`);
}

// =================================================================================================================
// Paso «reportes»
// =================================================================================================================
async function pasoReportes() {
  const t = await porSlug(D.tenant.slug);
  if (!t || t.es_demo) salir(`No existe el tenant real «${D.tenant.slug}»: corre antes «--paso tenant».`);
  const usuarios = leer(await db.from("perfiles_usuario").select("id, email, rol, area, activo").eq("tenant_id", t.id), "usuarios");
  const resp = new Map();
  for (const [area, correo] of Object.entries(D.responsables)) {
    const u = usuarios.find((x) => x.email?.toLowerCase() === correo.toLowerCase() && x.activo);
    if (!u) salir(`Falta el responsable de «${area}» en el tenant real: ${DESDE_MOCKUP ? "corre antes «--paso usuarios»" : "dalo de alta desde /admin/usuarios"}.`);
    if (u.area !== area) salir(`El responsable de «${area}» está dado de alta en otra área («${u.area}»).`);
    resp.set(area, u.id);
  }
  console.log(`Responsables: ${resp.size} de ${D.areas.length} áreas`);
  const plantillas = leer(await db.from("plantillas").select("id, nombre").eq("nombre", D.plantilla), "plantillas");
  if (plantillas.length !== 1) salir(`Se esperaba una plantilla «${D.plantilla}»; hay ${plantillas.length}.`);
  const items = leer(await db.from("plantilla_solicitudes").select("titulo, descripcion, area_asignada, es_cuantitativa, unidad_esperada, orden, datapoint_ids, rubro_taxonomia").eq("plantilla_id", plantillas[0].id).order("orden"), "renglones");
  const sinMapa = [...new Set(items.map((i) => i.area_asignada))].filter((a) => !D.mapa_areas[a]);
  if (sinMapa.length) salir(`La plantilla trae áreas que mapa_areas no traduce: ${sinMapa.join(", ")}`);
  const conRubro = items.filter((i) => i.rubro_taxonomia).length;
  console.log(`Plantilla «${D.plantilla}»: ${items.length} renglones, ${conRubro} con rubro`);
  for (const m of MUEVE) {
    const n = items.filter((i) => m.rx.test(i.titulo)).length;
    if (n !== 1) salir(`mueve «${m.re}» casa con ${n} renglones de la plantilla (se espera 1).`);
  }
  const reparto = Object.fromEntries(D.areas.map((a) => [a, items.filter((i) => areaDe(i) === a).length]));
  console.log(`Reparto por área${MUEVE.length ? ` (con ${MUEVE.length} reasignación(es) de «mueve»)` : ""}: ${D.areas.map((a) => `${a} ${reparto[a]}`).join(" · ")}`);
  const enCero = D.areas.filter((a) => reparto[a] === 0);
  const conExtra = enCero.filter((a) => EXTRA.some((x) => x.area === a));
  if (conExtra.length) console.log(`  · ${conExtra.join(", ")}: sin renglones de la plantilla; sus solicitudes llegan con «--paso solicitudes» (${EXTRA.filter((x) => conExtra.includes(x.area)).length}).`);
  const sinNada = enCero.filter((a) => !conExtra.includes(a));
  if (sinNada.length) console.log(`  ⚠ ${sinNada.length} área(s) sin solicitudes: ${sinNada.join(", ")}. «verificar» exige que ninguna quede en 0: agrega su «mueve» o sus solicitudes.`);

  // La declaración de cumplimiento vive en el reporte desde v46; sin esas columnas, no se escribe y se avisa.
  const conDeclaracion = !(await db.from("reportes").select("declaracion_cumplimiento, declaracion_cumplimiento_texto").limit(1)).error;
  if (!conDeclaracion && D.reportes.some((r) => r.declaracion_cumplimiento)) console.log("  ⚠ el destino no tiene las columnas de la declaración de cumplimiento (v46): no se escribe");
  const plan = [];
  for (const r of D.reportes) {
    const ya = leer(await db.from("reportes").select("id, nombre, ejercicio, anio_adopcion, alivios").eq("tenant_id", t.id).eq("ejercicio", r.ejercicio), "reportes");
    if (ya.length > 1) salir(`Hay ${ya.length} reportes ${r.ejercicio} de «${t.slug}»: revisa antes de seguir.`);
    plan.push({ r, ya: ya[0] ?? null });
    console.log(`  · ${r.ejercicio} «${r.nombre}» · adopción ${r.anio_adopcion} · alivios ${JSON.stringify(r.alivios)} · ${r.desde_plantilla ? `${items.length} solicitudes de la plantilla, sin escena` : "vacío"}${r.declaracion_cumplimiento ? ` · declaración «${r.declaracion_cumplimiento}»${r.declaracion_cumplimiento_texto ? " con su texto" : ""}` : ""}${plan.at(-1).ya ? " · YA EXISTE, se salta" : ""}`);
  }
  const nuevos = plan.filter((p) => !p.ya);
  if (!aplicar) { console.log(`\nRevisión terminada: ${nuevos.length} reporte(s) por crear. Nada se escribió.`); return; }
  if (!nuevos.length) { console.log("\nNada que hacer: los reportes ya existen."); return; }
  await confirmar(`crear ${nuevos.length} reporte(s) de «${t.slug}»`);
  for (const { r } of nuevos) {
    const declaracion = conDeclaracion && r.declaracion_cumplimiento ? { declaracion_cumplimiento: r.declaracion_cumplimiento, declaracion_cumplimiento_texto: r.declaracion_cumplimiento_texto ?? null } : {};
    const ins = await db.from("reportes").insert({ tenant_id: t.id, nombre: r.nombre, ejercicio: r.ejercicio, anio_adopcion: r.anio_adopcion, alivios: r.alivios, estado: "activo", ...declaracion }).select("id").single();
    if (ins.error) salir(`reporte ${r.ejercicio}: ${ins.error.message}`);
    const rid = ins.data.id;
    let n = 0;
    if (r.desde_plantilla) {
      for (const it of items) {
        const area = areaDe(it);
        const s = await db.from("solicitudes").insert({
          reporte_id: rid, titulo: it.titulo, descripcion: it.descripcion, area_asignada: area, es_cuantitativa: it.es_cuantitativa,
          unidad_esperada: it.unidad_esperada, orden: it.orden, rubro_taxonomia: it.rubro_taxonomia, responsable_cliente_id: resp.get(area) ?? null, origen: "irstrat",
        }).select("id").single();
        if (s.error) salir(`solicitud «${it.titulo.slice(0, 40)}»: ${s.error.message}. Borra el reporte ${r.ejercicio} incompleto desde el panel antes de reintentar.`);
        const dps = (it.datapoint_ids ?? []).filter(Boolean);
        if (dps.length) { const m = await db.from("mapeo_solicitud_datapoint").insert(dps.map((datapoint_id) => ({ solicitud_id: s.data.id, datapoint_id }))); if (m.error) salir(`mapeo: ${m.error.message}`); }
        const rec = await db.from("solicitudes_recordatorios").insert([7, 1].map((dias_antes) => ({ solicitud_id: s.data.id, dias_antes, activo: true })));
        if (rec.error) salir(`recordatorios: ${rec.error.message}`);
        n++;
      }
      await log(t.id, "reporte_creado_desde_plantilla", "reportes", rid, { nombre: r.nombre, ejercicio: r.ejercicio, plantilla: D.plantilla, plantilla_id: plantillas[0].id, solicitudes: n, fallidas: 0, anio_adopcion: r.anio_adopcion, alivios: r.alivios, sin_escena: true, declaracion_cumplimiento: declaracion.declaracion_cumplimiento ?? null, declaracion_cumplimiento_fuente: r.declaracion_cumplimiento_fuente ?? null });
    } else {
      await log(t.id, "reporte_creado", "reportes", rid, { nombre: r.nombre, ejercicio: r.ejercicio, anio_adopcion: r.anio_adopcion, alivios: r.alivios, vacio: true });
    }
    console.log(`  ✓ ${r.ejercicio}: ${n} solicitudes`);
  }
  console.log(`\n✓ Paso «reportes» aplicado. Sigue: «--paso ${EXTRA.length ? "solicitudes" : "verificar"}».`);
}

// =================================================================================================================
// Paso «solicitudes» (fuera de la plantilla)
// =================================================================================================================
/** Ids del catálogo por código exacto (nunca por igualdad escrita a mano: los códigos vienen copiados del catálogo). */
async function idsDeCodigos(codigos) {
  const filas = leer(await db.from("datapoints_taxonomia").select("id, codigo, activo").in("codigo", codigos), "catálogo");
  const faltan = codigos.filter((c) => !filas.some((f) => f.codigo === c && f.activo !== false));
  if (faltan.length) salir(`Códigos que no están (o no están activos) en el catálogo de ${destino}: ${faltan.join(", ")}.`);
  return codigos.map((c) => filas.find((f) => f.codigo === c).id);
}

async function pasoSolicitudes() {
  const t = await porSlug(D.tenant.slug);
  if (!t || t.es_demo) salir(`No existe el tenant real «${D.tenant.slug}»: corre antes «--paso tenant».`);
  if (!EXTRA.length) { console.log("\nLos datos no traen solicitudes_extra: nada que hacer."); return; }
  const usuarios = leer(await db.from("perfiles_usuario").select("id, email, area, activo").eq("tenant_id", t.id), "usuarios");
  const plan = [];
  console.log(`\nSolicitudes fuera de la plantilla: ${EXTRA.length}`);
  console.log("| Reporte | Orden | Solicitud | Área | Responsable | Códigos | Estado |");
  console.log("|---|---|---|---|---|---|---|");
  for (const x of EXTRA) {
    const rep = leer(await db.from("reportes").select("id, estado").eq("tenant_id", t.id).eq("ejercicio", x.ejercicio).maybeSingle(), "reporte");
    if (!rep) salir(`No existe el reporte ${x.ejercicio} de «${t.slug}»: corre antes «--paso reportes».`);
    if (rep.estado === "congelado") salir(`El reporte ${x.ejercicio} está congelado.`);
    const correo = D.responsables[x.area];
    const resp = correo ? usuarios.find((u) => u.email?.toLowerCase() === correo.toLowerCase() && u.activo) : null;
    if (correo && (!resp || resp.area !== x.area)) salir(`Falta el responsable de «${x.area}» (${correo}) en el tenant real, o está en otra área.`);
    const ids = await idsDeCodigos(x.codigos);
    const ya = leer(await db.from("solicitudes").select("id, area_asignada, orden").eq("reporte_id", rep.id).eq("titulo", x.titulo), "solicitudes");
    if (ya.length > 1) salir(`«${x.titulo}» está ${ya.length} veces en el reporte ${x.ejercicio}.`);
    const choque = leer(await db.from("solicitudes").select("titulo").eq("reporte_id", rep.id).eq("orden", x.orden).neq("titulo", x.titulo), "orden");
    if (choque.length) salir(`El orden ${x.orden} del reporte ${x.ejercicio} ya lo usa «${choque[0].titulo}».`);
    let estado = "por crear";
    if (ya[0]) {
      const m = leer(await db.from("mapeo_solicitud_datapoint").select("datapoint_id").eq("solicitud_id", ya[0].id), "mapeo").map((y) => y.datapoint_id);
      const faltan = ids.filter((id) => !m.includes(id));
      estado = faltan.length ? `ya existe; faltan ${faltan.length} enlace(s)` : "ya está";
      if (ya[0].area_asignada !== x.area) salir(`«${x.titulo}» ya existe en «${ya[0].area_asignada}», no en «${x.area}». Revísala en el panel.`);
      if (faltan.length) plan.push({ x, rep, resp, ids: faltan, existente: ya[0].id });
    } else plan.push({ x, rep, resp, ids, existente: null });
    console.log(`| ${x.ejercicio} | ${x.orden} | ${x.titulo} | ${x.area} | ${resp?.email ?? "—"} | ${x.codigos.join(", ")} | ${estado} |`);
  }
  if (!aplicar) { console.log(`\nRevisión terminada: ${plan.filter((p) => !p.existente).length} por crear y ${plan.filter((p) => p.existente).length} por completar. Nada se escribió.`); return; }
  if (!plan.length) { console.log("\nNada que hacer: las solicitudes ya están."); return; }
  await confirmar(`crear o completar ${plan.length} solicitud(es) de «${t.slug}»`);
  for (const { x, rep, resp, ids, existente } of plan) {
    let sid = existente;
    if (!sid) {
      const s = await db.from("solicitudes").insert({
        reporte_id: rep.id, titulo: x.titulo, descripcion: x.descripcion ?? null, area_asignada: x.area, es_cuantitativa: false,
        unidad_esperada: null, orden: x.orden, responsable_cliente_id: resp?.id ?? null, origen: "irstrat",
      }).select("id").single();
      if (s.error) salir(`«${x.titulo}»: ${s.error.message}`);
      sid = s.data.id;
      const rec = await db.from("solicitudes_recordatorios").insert([7, 1].map((dias_antes) => ({ solicitud_id: sid, dias_antes, activo: true })));
      if (rec.error) salir(`recordatorios: ${rec.error.message}`);
    }
    const m = await db.from("mapeo_solicitud_datapoint").insert(ids.map((datapoint_id) => ({ solicitud_id: sid, datapoint_id })));
    if (m.error) salir(`enlaces de «${x.titulo}»: ${m.error.message}`);
    await log(t.id, existente ? "solicitud_editada" : "solicitud_creada", "solicitudes", sid, { titulo: x.titulo, area: x.area, reporte: x.ejercicio, codigos: x.codigos, enlaces_nuevos: ids.length, motivo: x.motivo ?? "Alta de cliente real: solicitud fuera de la plantilla." });
    console.log(`  ✓ ${x.titulo}${existente ? ` (+${ids.length} enlace(s))` : ""}`);
  }
  console.log("\n✓ Paso «solicitudes» aplicado. Sigue: «--paso verificar».");
}

// =================================================================================================================
// Paso «verificar» (solo lectura)
// =================================================================================================================
async function pasoVerificar() {
  console.log("\n1. Mockup");
  const mock = await porSlug(D.mockup.nuevo_slug);
  ok(!!mock && mock.es_demo && !mock.activo && mock.prefijo_folio === D.mockup.nuevo_prefijo, `«${D.mockup.nuevo_slug}» / ${D.mockup.nuevo_prefijo}, demo e inactivo, sin borrar`);
  ok(!!mock && mock.nombre === nombreDemo(mock.nombre) && mock.nombre !== D.tenant.nombre, `nombre visible del mockup «${mock?.nombre ?? "—"}», con «(demo)» y distinto del real`);
  if (mock) {
    const { count } = await db.from("reportes").select("id", { count: "exact", head: true }).eq("tenant_id", mock.id);
    ok((count ?? 0) > 0, `el mockup conserva sus reportes (${count})`);
  }
  console.log("\n2. Tenant real");
  const t = await porSlug(D.tenant.slug);
  ok(!!t && !t.es_demo && t.activo && t.prefijo_folio === D.tenant.prefijo && t.nombre === D.tenant.nombre, `«${D.tenant.slug}» / ${D.tenant.prefijo}: real (es_demo = false) y activo`);
  if (!t) { console.log(`\n✗ ${fallas.length} comprobación(es) en rojo.`); process.exit(1); }
  for (const [k, v] of Object.entries(bandera(true))) ok(igual(t[k], v), `${k} = ${JSON.stringify(v)}`);
  const areas = leer(await db.from("areas_tenant").select("nombre").eq("tenant_id", t.id), "áreas").map((a) => a.nombre);
  ok(D.areas.every((a) => areas.includes(a)) && areas.length === D.areas.length, `áreas: ${areas.length} de ${D.areas.length}`);
  console.log("\n3. Perfil");
  const cols = await columnasPerfil();
  const p = leer(await db.from("perfil_emisor").select(cols.join(", ")).eq("tenant_id", t.id).maybeSingle(), "perfil");
  for (const c of cols.filter((c) => D.perfil[c] !== undefined)) ok(igual(p?.[c], D.perfil[c]), `${c}`);
  console.log(`\n4. Usuarios (${DESDE_MOCKUP ? `cuentas del mockup, decisión del ${D.consecuencias_cuentas_mockup.fecha_decision}` : "alta por invitación desde el panel"})`);
  const us = leer(await db.from("perfiles_usuario").select("email, rol, area, activo").eq("tenant_id", t.id), "usuarios");
  const esperados = D.usuarios.map((u) => u.email.toLowerCase());
  const presentes = us.filter((u) => esperados.includes(u.email?.toLowerCase()));
  ok(presentes.length === esperados.length, `usuarios en el tenant real: ${presentes.length} de ${esperados.length}`);
  ok(D.usuarios.every((u) => { const x = us.find((y) => y.email?.toLowerCase() === u.email.toLowerCase()); return x && x.activo && x.rol === u.rol && (u.area === undefined ? x.area == null || D.areas.includes(x.area) : (x.area ?? null) === (u.area ?? null)); }), "cada uno activo, con su rol y un área del cliente");
  if (DESDE_MOCKUP) {
    ok(us.every((u) => esperados.includes(u.email?.toLowerCase())), `ninguna cuenta fuera de las del mockup (${us.length} en el real)`);
    if (mock) {
      const { count } = await db.from("perfiles_usuario").select("id", { count: "exact", head: true }).eq("tenant_id", mock.id).in("email", D.usuarios.map((u) => u.email));
      ok((count ?? 0) === 0, `ninguna de esas cuentas sigue en el mockup (${count ?? 0})`);
    }
    const { data: ev } = await db.from("bitacora").select("id").eq("tenant_id", t.id).eq("accion", "usuario_trasladado");
    ok((ev?.length ?? 0) >= esperados.length, `bitácora: ${ev?.length ?? 0} traslados registrados con fecha de decisión y consecuencias`);
  } else ok(!us.some((u) => /\.example$/i.test(u.email ?? "")), "ninguna cuenta de dominio reservado (@…example) en el tenant real");
  console.log("\n5. Reportes");
  for (const r of D.reportes) {
    const rep = leer(await db.from("reportes").select("id, anio_adopcion, alivios").eq("tenant_id", t.id).eq("ejercicio", r.ejercicio).maybeSingle(), "reporte");
    ok(!!rep && rep.anio_adopcion === r.anio_adopcion && igual(rep.alivios ?? {}, r.alivios), `${r.ejercicio}: adopción ${r.anio_adopcion}, alivios ${JSON.stringify(r.alivios)}`);
    if (!rep) continue;
    if (r.declaracion_cumplimiento) {
      const d = await db.from("reportes").select("declaracion_cumplimiento, declaracion_cumplimiento_texto").eq("id", rep.id).maybeSingle();
      if (d.error) console.log(`  ⚠ ${r.ejercicio}: el destino no tiene las columnas de la declaración (v46)`);
      else ok(d.data?.declaracion_cumplimiento === r.declaracion_cumplimiento && (d.data?.declaracion_cumplimiento_texto ?? null) === (r.declaracion_cumplimiento_texto ?? null), `${r.ejercicio}: declaración «${r.declaracion_cumplimiento}»${r.declaracion_cumplimiento_texto ? ", con el texto de la emisora tal cual" : ""}`);
    }
    const sols = leer(await db.from("solicitudes").select("id, titulo, estado, area_asignada, responsable_cliente_id, fecha_limite").eq("reporte_id", rep.id), "solicitudes");
    if (r.desde_plantilla) {
      const ids = sols.map((s) => s.id);
      const [{ count: ev }, { count: cap }] = ids.length ? await Promise.all([
        db.from("evidencias").select("id", { count: "exact", head: true }).in("solicitud_id", ids),
        db.from("capturas_valor").select("id", { count: "exact", head: true }).in("solicitud_id", ids),
      ]) : [{ count: 0 }, { count: 0 }];
      ok(sols.length > 0 && sols.every((s) => s.estado === "pendiente" && !s.fecha_limite), `${r.ejercicio}: ${sols.length} solicitudes, todas «pendiente» y sin fecha límite (sin escena)`);
      ok((ev ?? 0) === 0 && (cap ?? 0) === 0, `${r.ejercicio}: sin evidencias ni capturas`);
      ok(sols.every((s) => D.areas.includes(s.area_asignada)), `${r.ejercicio}: todas en áreas del cliente`);
      ok(sols.every((s) => s.responsable_cliente_id || !D.responsables[s.area_asignada]), `${r.ejercicio}: responsables asignados por área`);
      const porArea = Object.fromEntries(D.areas.map((a) => [a, sols.filter((s) => s.area_asignada === a).length]));
      const enCero = D.areas.filter((a) => porArea[a] === 0);
      ok(!enCero.length, `${r.ejercicio}: ninguna área en 0 (${D.areas.map((a) => `${a} ${porArea[a]}`).join(" · ")})`);
      for (const m of MUEVE) {
        const s = sols.filter((x) => m.rx.test(x.titulo));
        ok(s.length === 1 && s[0].area_asignada === m.area, `${r.ejercicio}: «${m.re}» en ${m.area}`);
      }
    } else ok(sols.length === 0, `${r.ejercicio}: vacío`);
  }
  if (EXTRA.length) {
    console.log("\n6. Solicitudes fuera de la plantilla");
    for (const x of EXTRA) {
      const rep = leer(await db.from("reportes").select("id").eq("tenant_id", t.id).eq("ejercicio", x.ejercicio).maybeSingle(), "reporte");
      const s = rep ? leer(await db.from("solicitudes").select("id, area_asignada, responsable_cliente_id").eq("reporte_id", rep.id).eq("titulo", x.titulo), "solicitudes") : [];
      const codigos = s.length === 1 ? leer(await db.from("mapeo_solicitud_datapoint").select("datapoint:datapoints_taxonomia(codigo)").eq("solicitud_id", s[0].id), "mapeo").map((m) => m.datapoint?.codigo) : [];
      ok(s.length === 1 && s[0].area_asignada === x.area && (!D.responsables[x.area] || !!s[0].responsable_cliente_id), `${x.ejercicio}: «${x.titulo}» en ${x.area}, con responsable`);
      ok(x.codigos.every((c) => codigos.includes(c)), `${x.ejercicio}: «${x.titulo}» ligada a ${x.codigos.join(", ")}`);
    }
  }
  console.log(fallas.length ? `\n✗ ${fallas.length} comprobación(es) en rojo.` : "\n✓ Alta verificada.");
  process.exit(fallas.length ? 1 : 0);
}

if (paso === "tenant") await pasoTenant();
else if (paso === "usuarios") await pasoUsuarios();
else if (paso === "reportes") await pasoReportes();
else if (paso === "solicitudes") await pasoSolicitudes();
else await pasoVerificar();
