#!/usr/bin/env node
// =============================================================================
// PRECARGA DEL REPORTE DE UN CLIENTE REAL, vía C (como el histórico de GCARSO), desde sus informes publicados.
// Generaliza precarga-odonnell-2025.mjs (encargo odonnell-alta-real, Fase 3) para cualquier tenant (encargo
// planigrupo-alta-real, Fase 2). Lo corre Esteban en staging; Claude Code lo prueba solo en el stack local.
//
//   node --env-file=<entorno> scripts/alta/precarga-cliente.mjs --destino staging --tenant <slug> --ejercicio <año> \
//        --credenciales <seed-…json> [--datos <json>] [--aplicar]
//
// Datos: scripts/alta/datos/<slug>/precarga-<año>.json. Cada cifra y cada texto es literal y lleva su página del PDF.
// Las fuentes (`fuentes`: archivo, ruta, sha256, etiqueta y prefijo) son PDF publicados que NO se versionan: viven en
// normas/_fuentes/<slug>/ y el script comprueba su sha256 antes de conectarse. Lo que no está en las fuentes no se
// carga: queda pendiente, nunca en cero.
//
// Qué escribe en el reporte del ejercicio (cada cosa solo si no está ya; nada se sobrescribe):
//   1. Perfil: el criterio de cuantificación (NIIF S2 21(a)), si el campo está vacío.
//   2. Registro de clima: riesgos y oportunidades con tipo, horizontes y descripción, y sus valores del ejercicio.
//   3. Objetivos, con su detalle.
//   4. Solicitudes: por cada cifra o texto, las páginas del PDF recortadas como evidencia (en nombre del área de la
//      solicitud) y la captura confirmada con la cita en `justificacion`, o el extracto confirmado con su página. Una
//      serie de cifras puede mezclar fuentes (p. ej. el ejercicio del Formato y el año anterior del informe anual): cada
//      fuente y juego de páginas es su propia evidencia, y cada cifra, su año real. La lectura de esas evidencias queda
//      «omitido»: el contenido ya viene transcrito, no se lee con el modelo.
//   5. Cuestionarios.
// Bitácora: un evento `precarga_irstrat` por cosa escrita, «precarga <año> por IRStrat», con la fecha de los datos.
//
// Sin --aplicar solo revisa e imprime, solicitud por solicitud: valor, unidad, página, archivo y fuente, para cotejar.
// Idempotente por detección (evidencia por nombre y marca, captura por periodo y cita, extracto por texto, registro y
// objetivo por nombre, cuestionario por hoja y pregunta): lo escrito no se vuelve a escribir. Para O'Donnell las
// etiquetas, prefijos y citas son las de precarga-odonnell-2025.mjs, así que lo ya precargado se reconoce.
// =============================================================================
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import readline from "node:readline/promises";
import { createRequire } from "node:module";

const req = createRequire(path.join(process.cwd(), "package.json"));
const { createClient } = req("@supabase/supabase-js");
const { PDFDocument } = req("pdf-lib");

const DESTINOS = {
  staging: { ref: "ewgnvjtjhvdltvkopptn", prueba: (u) => u.includes("ewgnvjtjhvdltvkopptn") },
  local: { ref: "local", prueba: (u) => /^http:\/\/(127\.0\.0\.1|localhost):54321/.test(u) },
};
const STAFF = "admin@irstrat.example";
const SCRIPT = "precarga-cliente.mjs";

const argv = process.argv.slice(2);
const opcion = (n) => { const i = argv.indexOf(n); return i === -1 ? null : argv[i + 1]; };
const salir = (m) => { console.error(`✗ ${m}`); process.exit(2); };
const destino = opcion("--destino");
const TENANT_SLUG = opcion("--tenant");
const EJERCICIO = Number(opcion("--ejercicio"));
const aplicar = argv.includes("--aplicar");
const cfg = DESTINOS[destino];
if (!cfg || !TENANT_SLUG || !Number.isInteger(EJERCICIO)) salir("Uso: --destino <staging|local> --tenant <slug> --ejercicio <año> [--credenciales <archivo>] [--datos <json>] [--aplicar]");
const URL_SB = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const ANON = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";
const SERVICE = process.env.SUPABASE_SERVICE_ROLE_KEY ?? "";
if (!cfg.prueba(URL_SB) || (destino !== "staging" && URL_SB.includes(DESTINOS.staging.ref))) salir(`NEXT_PUBLIC_SUPABASE_URL no es la de ${destino}.`);
if (!ANON || !SERVICE) salir("Faltan NEXT_PUBLIC_SUPABASE_ANON_KEY o SUPABASE_SERVICE_ROLE_KEY en el entorno.");

// --- Datos y fuentes --------------------------------------------------------------------------------------------
const archivoDatos = opcion("--datos") ?? path.join(process.cwd(), "scripts/alta/datos", TENANT_SLUG, `precarga-${EJERCICIO}.json`);
if (!fs.existsSync(archivoDatos)) salir(`No existe ${path.relative(process.cwd(), archivoDatos)}.`);
const D = JSON.parse(fs.readFileSync(archivoDatos, "utf8"));
if (D.tenant && D.tenant !== TENANT_SLUG) salir(`Los datos son de «${D.tenant}», no de «${TENANT_SLUG}».`);
if (D.ejercicio && D.ejercicio !== EJERCICIO) salir(`Los datos son del ejercicio ${D.ejercicio}, no del ${EJERCICIO}.`);
const MARCA = D.marca;
if (!MARCA || !D.fecha || !D.fuentes || !D.solicitudes) salir("Los datos llevan marca, fecha, fuentes y solicitudes.");
const PDF = {};
const ETIQUETA = {};
const PREFIJO = {};
for (const [clave, f] of Object.entries(D.fuentes)) {
  if (!f.archivo || !f.ruta || !f.sha256 || !f.etiqueta || !f.prefijo) salir(`La fuente «${clave}» lleva archivo, ruta, sha256, etiqueta y prefijo.`);
  const ruta = path.resolve(process.cwd(), f.ruta);
  if (!fs.existsSync(ruta)) salir(`Falta la fuente «${clave}»: ${f.ruta} (no se versiona; va en normas/_fuentes/${TENANT_SLUG}/).`);
  const buf = fs.readFileSync(ruta);
  const sha = crypto.createHash("sha256").update(buf).digest("hex");
  if (sha !== f.sha256) salir(`${f.ruta}: el PDF no es el de los datos (sha256 ${sha.slice(0, 12)}…, se espera ${f.sha256.slice(0, 12)}…).`);
  PDF[clave] = buf;
  ETIQUETA[clave] = f.etiqueta;
  PREFIJO[clave] = f.prefijo;
}
// Campos cerrados: el valor tiene que ser una opción del campo, no el texto de la fuente (revisión automática del PR #77:
// «Alcance 2 (emisiones de GEI)» no lo reconoce el editor de objetivos y lo descarta al guardar). El literal de la fuente
// va en la nota. Copias de lib/objetivos-opciones.ts, app/admin/registros/actions.ts y los CHECK de objetivos.origen_objetivo
// y registros_clima.tipo, porque el script corre sin TypeScript.
const CERRADOS = {
  tipo: { climatico: ["Fijado por la entidad", "Fijado por ley o regulación", "Objetivo de emisiones de gases de efecto invernadero"], sostenibilidad: ["Fijado por la entidad", "Fijado por ley o regulación"] },
  tipo_objetivo: ["Cuantitativo", "Absoluto", "De intensidad"],
  origen_objetivo: ["Fijado por la Emisora", "Requerido por ley o regulación"],
  gases_cubiertos: ["Dióxido de carbono (CO2)", "Metano (CH4)", "Óxido nitroso (N2O)", "Hidrofluorocarburos (HFC)", "Perfluorocarburos (PFC)", "Hexafluoruro de azufre (SF6)", "Trifluoruro de nitrógeno (NF3)"],
  alcances_cubiertos: ["Alcance 1", "Alcance 2", "Alcance 3"],
  bruto_neto: ["Emisiones brutas de gases de efecto invernadero", "Emisiones netas de gases de efecto invernadero"],
  booleano: ["Verdadero", "Falso"],
  tipo_registro: ["riesgo_fisico", "riesgo_transicion", "oportunidad"],
  horizonte: ["Corto plazo", "Mediano plazo", "Largo plazo"],
};
{
  const malos = [];
  const una = (que, v, canon) => { if (v != null && !canon.includes(v)) malos.push(`${que}: «${v}»`); };
  const varias = (que, v, canon) => { for (const x of String(v ?? "").split("; ").map((s) => s.trim()).filter(Boolean)) una(que, x, canon); };
  for (const o of D.objetivos ?? []) {
    const d = o.detalle ?? {};
    una(`«${o.nombre}» · ámbito`, o.ambito, Object.keys(CERRADOS.tipo));
    una(`«${o.nombre}» · tipo`, o.tipo, CERRADOS.tipo[o.ambito] ?? []);
    una(`«${o.nombre}» · tipo_objetivo`, o.tipo_objetivo, CERRADOS.tipo_objetivo);
    una(`«${o.nombre}» · origen_objetivo`, o.origen_objetivo, CERRADOS.origen_objetivo);
    varias(`«${o.nombre}» · gases_cubiertos`, d.gases_cubiertos, CERRADOS.gases_cubiertos);
    varias(`«${o.nombre}» · alcances_cubiertos`, d.alcances_cubiertos, CERRADOS.alcances_cubiertos);
    una(`«${o.nombre}» · bruto_neto`, d.bruto_neto, CERRADOS.bruto_neto);
    una(`«${o.nombre}» · validacion_tercero`, d.validacion_tercero, CERRADOS.booleano);
    una(`«${o.nombre}» · enfoque_descarbonizacion`, d.enfoque_descarbonizacion, CERRADOS.booleano);
  }
  for (const r of D.registros ?? []) {
    una(`registro «${r.nombre}» · tipo`, r.tipo, CERRADOS.tipo_registro);
    for (const h of r.horizontes ?? []) una(`registro «${r.nombre}» · horizonte`, h, CERRADOS.horizonte);
  }
  if (malos.length) {
    for (const m of malos) console.error(`  ✗ ${m}`);
    salir(`${malos.length} valor(es) de campos cerrados no son una opción del campo: corrige los datos (el literal de la fuente va en la nota). No se escribió nada.`);
  }
}
const FUENTE_POR_OMISION = D.fuentes.formato ? "formato" : Object.keys(D.fuentes)[0];
const fuenteDe = (x) => {
  const f = x.fuente ?? FUENTE_POR_OMISION;
  if (!D.fuentes[f]) salir(`Fuente desconocida «${f}» en los datos.`);
  return f;
};
const paginasTxt = (ps) => (ps.length === 1 ? `p. ${ps[0]}` : `pp. ${ps.join(", ")}`);
const archivoDe = (fuente, ps) => `${PREFIJO[fuente]}-p${ps.join("-")}.pdf`;
async function recortar(fuente, ps) {
  const original = await PDFDocument.load(PDF[fuente], { ignoreEncryption: true });
  const salida = await PDFDocument.create();
  for (const pg of await salida.copyPages(original, ps.map((p) => p - 1))) salida.addPage(pg);
  return Buffer.from(await salida.save());
}

// --- Sesión ------------------------------------------------------------------------------------------------------
let password;
if (destino === "staging") {
  const credArch = opcion("--credenciales");
  if (!credArch) salir("En staging hace falta --credenciales (contraseña del staff del seed).");
  password = JSON.parse(fs.readFileSync(credArch, "utf8"))[STAFF]?.password;
} else password = fs.readFileSync(path.join(process.cwd(), "supabase/seed.sql"), "utf8").match(/crypt\('([^']+)'/)?.[1];
if (!password) salir(`No se encontró la contraseña de ${STAFF}.`);
const db = createClient(URL_SB, ANON, { auth: { persistSession: false } });
const admin = createClient(URL_SB, SERVICE, { auth: { persistSession: false } });
const { data: sesion, error: eLogin } = await db.auth.signInWithPassword({ email: STAFF, password });
if (eLogin) salir(`No se pudo abrir la sesión de ${STAFF}.`);
const { data: yo } = await db.from("perfiles_usuario").select("id, rol, tenant_id").eq("id", sesion.user.id).single();
if (!yo || yo.tenant_id !== null) salir(`${STAFF} no es staff en ${destino}.`);
console.log(`Destino: ${destino} · sesión de ${STAFF} (rol ${yo.rol}) · tenant «${TENANT_SLUG}» ${EJERCICIO} · ${aplicar ? "APLICAR" : "revisar, sin escribir"} · datos del ${D.fecha}`);
console.log(`Fuentes (sha256 ✓): ${Object.values(D.fuentes).map((f) => `${f.etiqueta} (${f.archivo})`).join(" · ")}`);

const leer = (r, que) => { if (r.error) salir(`${que}: ${r.error.message}`); return r.data; };
const log = async (tenantId, entidad, entidadId, detalle) => {
  const { error } = await db.rpc("fn_log_evento", {
    p_tenant_id: tenantId, p_usuario_id: yo.id, p_accion: "precarga_irstrat", p_entidad: entidad, p_entidad_id: entidadId,
    p_detalle: { motivo: `precarga ${EJERCICIO} por IRStrat`, fecha: D.fecha, via: SCRIPT, ...detalle },
  });
  if (error) salir(`bitácora: ${error.message}`);
};

// --- Tenant, reporte y solicitudes --------------------------------------------------------------------------------
const tenant = leer(await db.from("tenants").select("id, nombre, es_demo, staff_puede_cargar").eq("slug", TENANT_SLUG).maybeSingle(), "tenant");
if (!tenant || tenant.es_demo) salir(`No existe el tenant real «${TENANT_SLUG}»: el alta va antes.`);
if (!tenant.staff_puede_cargar) salir(`«${TENANT_SLUG}» no tiene la carga por IRStrat encendida.`);
const reporte = leer(await db.from("reportes").select("id, nombre").eq("tenant_id", tenant.id).eq("ejercicio", EJERCICIO).maybeSingle(), "reporte");
if (!reporte) salir(`«${TENANT_SLUG}» no tiene reporte ${EJERCICIO}.`);
const sols = leer(await db.from("solicitudes").select("id, orden, titulo, area_asignada, estado").eq("reporte_id", reporte.id), "solicitudes");
const porOrden = new Map(sols.map((s) => [s.orden, s]));
const esperadas = Object.entries(D.solicitudes);
const distintas = esperadas.filter(([o, t]) => porOrden.get(Number(o))?.titulo !== t);
if (sols.length !== esperadas.length || distintas.length) {
  for (const [o, t] of distintas) console.log(`  ✗ ${o}: se espera «${t}», hay «${porOrden.get(Number(o))?.titulo ?? "nada"}»`);
  salir(`El reporte ${EJERCICIO} tiene ${sols.length} solicitudes y ${distintas.length} títulos distintos de los datos (se esperan ${esperadas.length}).`);
}
console.log(`Cliente: ${tenant.nombre} · ${reporte.nombre} · ${sols.length} solicitudes, títulos como los datos ✓`);

// --- Plan por solicitud ---------------------------------------------------------------------------------------------
const plan = new Map(); // orden → { tipo, ... }
const poner = (o, x) => { if (plan.has(o)) salir(`La solicitud ${o} aparece dos veces en los datos.`); plan.set(o, x); };
for (const c of D.capturas ?? []) poner(c.orden, { tipo: "cifra", ...c });
for (const t of D.textos ?? []) poner(t.orden, { tipo: "texto", ...t });
for (const p of D.pendientes ?? []) for (const o of p.ordenes) poner(o, { tipo: "pendiente", motivo: p.motivo });
const sinPlan = [...porOrden.keys()].filter((o) => !plan.has(o));
if (sinPlan.length) salir(`Solicitudes sin destino en los datos: ${sinPlan.join(", ")}.`);

const evidenciaPrevia = async (sol, nombre) => {
  const r = leer(await db.from("evidencias").select("id, version").eq("solicitud_id", sol.id).eq("nombre_original", nombre).like("notas", `${MARCA}%`).limit(1), "evidencias");
  return r[0] ?? null;
};
const capturaPrevia = async (sol, periodo, justificacion) =>
  leer(await db.from("capturas_valor").select("id").eq("solicitud_id", sol.id).eq("periodo", periodo).eq("justificacion", justificacion).limit(1), "capturas").length > 0;
// Una cifra puede ser una serie (desglose y años anteriores, cada uno con su año real). Dentro de un periodo, el total
// va al final: la plataforma toma la última captura confirmada del periodo como valor vigente.
const serieDe = (p) => p.serie ?? [{ periodo: String(EJERCICIO), valor: p.valor, cita: p.cita }];
const extractoPrevio = async (sol, texto) =>
  leer(await db.from("sugerencias_captura").select("id").eq("solicitud_id", sol.id).eq("tipo", "texto").eq("estado", "confirmada").eq("extracto", texto).limit(1), "extractos").length > 0;
const citarCon = (fuente, ps) => (cita) => `${MARCA} ${ETIQUETA[fuente]} (${D.fuentes[fuente].archivo}), ${paginasTxt(ps)}: ${cita}`;

const filas = [];
for (const [orden, sol] of [...porOrden.entries()].sort((a, b) => a[0] - b[0])) {
  const p = plan.get(orden);
  const fila = { orden, titulo: sol.titulo, area: sol.area_asignada, p, sol };
  if (p.tipo === "cifra") {
    // Una evidencia por fuente y juego de páginas.
    fila.grupos = [];
    for (const x of serieDe(p)) {
      const fuente = fuenteDe(x.fuente ? x : p);
      const paginas = x.paginas ?? p.paginas;
      const archivo = archivoDe(fuente, paginas);
      let g = fila.grupos.find((y) => y.archivo === archivo);
      if (!g) { g = { fuente, paginas, archivo, evidencia: await evidenciaPrevia(sol, archivo), serie: [] }; fila.grupos.push(g); }
      const justificacion = citarCon(fuente, paginas)(x.cita);
      g.serie.push({ ...x, justificacion, hecho: await capturaPrevia(sol, x.periodo, justificacion) });
    }
    fila.hecho = fila.grupos.every((g) => g.serie.every((x) => x.hecho));
  } else if (p.tipo === "texto") {
    p.fuente = fuenteDe(p);
    fila.archivo = archivoDe(p.fuente, p.paginas);
    fila.evidencia = await evidenciaPrevia(sol, fila.archivo);
    fila.hecho = await extractoPrevio(sol, p.extracto);
  }
  filas.push(fila);
}

// --- Revisión ---------------------------------------------------------------------------------------------------------
const corto = (s, n) => (s.length > n ? `${s.slice(0, n - 1)}…` : s);
const numero = (v) => (typeof v === "number" ? v.toLocaleString("en-US", { maximumFractionDigits: 6 }) : String(v));
console.log(`\n## Solicitudes del reporte ${EJERCICIO}\n`);
console.log("| # | Solicitud | Qué | Periodo | Valor | Unidad | Página | Archivo | Fuente | Estado |");
console.log("|---|---|---|---|---|---|---|---|---|---|");
for (const f of filas) {
  const { p } = f;
  if (p.tipo === "pendiente") { console.log(`| ${f.orden} | ${corto(f.titulo, 48)} | pendiente | — | — | — | — | — | — | ${corto(p.motivo, 80)} |`); continue; }
  if (p.tipo === "cifra") {
    for (const g of f.grupos) for (const x of g.serie) console.log(`| ${f.orden} | ${corto(f.titulo, 40)}${x.parte ? ` · ${x.parte}` : ""} | captura | ${x.periodo} | ${numero(x.valor)} | ${p.unidad} | ${paginasTxt(g.paginas)} | ${g.archivo} | ${ETIQUETA[g.fuente]} | ${x.hecho ? "ya está" : "por escribir"} |`);
    continue;
  }
  console.log(`| ${f.orden} | ${corto(f.titulo, 48)} | extracto | ${EJERCICIO} | texto (${p.extracto.length} car.): «${corto(p.extracto, 50)}» | — | ${paginasTxt(p.paginas)} | ${f.archivo} | ${ETIQUETA[p.fuente]} | ${f.hecho ? "ya está" : "por escribir"} |`);
}

const perfil = leer(await db.from("perfil_emisor").select("criterio_cuantificacion").eq("tenant_id", tenant.id).maybeSingle(), "perfil");
const crit = D.perfil?.criterio_cuantificacion ?? null;
const perfilEstado = !crit ? "sin dato en las fuentes" : (perfil?.criterio_cuantificacion ?? "").trim() === crit.texto ? "ya está" : (perfil?.criterio_cuantificacion ?? "").trim() ? "TIENE OTRO TEXTO: no se toca" : "por escribir";
console.log("\n## Perfil");
console.log(crit ? `- Criterio de cuantificación (NIIF S2 21(a)): ${crit.texto.length} car., ${ETIQUETA[fuenteDe(crit)]} ${paginasTxt(crit.paginas)} · ${perfilEstado}` : "- Criterio de cuantificación: sin dato en las fuentes");
if (D.perfil?.congruencia_estados_financieros?.pendiente) console.log(`- Congruencia con los estados financieros (B65(e)): pendiente. ${D.perfil.congruencia_estados_financieros.pendiente}`);

const REGISTROS = D.registros ?? [];
const regs = leer(await db.from("registros_clima").select("id, nombre").eq("reporte_id", reporte.id), "registros");
console.log(`\n## Registro de clima (valores ${EJERCICIO})\n`);
console.log("| # | Nombre | Tipo | Horizontes | Activos | % | Capital | Páginas | Estado |");
console.log("|---|---|---|---|---|---|---|---|---|");
for (const r of REGISTROS) console.log(`| ${r.n} | ${r.nombre} | ${r.tipo} | ${r.horizontes.join(", ")} | ${r.valores.cantidad_activos ?? "—"} | ${r.valores.porcentaje ?? "—"} | vacío (ver notas) | ${ETIQUETA[fuenteDe(r)]} ${paginasTxt(r.paginas)} | ${regs.some((x) => x.nombre === r.nombre) ? "ya está" : "por escribir"} |`);

const OBJETIVOS = D.objetivos ?? [];
const objs = leer(await db.from("objetivos").select("id, nombre").eq("reporte_id", reporte.id), "objetivos");
console.log("\n## Objetivos\n");
console.log("| Objetivo | Ámbito | Tipo | Origen | Tipo de objetivo | Periodo | Base | Meta | Fuente | Estado |");
console.log("|---|---|---|---|---|---|---|---|---|---|");
for (const o of OBJETIVOS) console.log(`| ${o.nombre} | ${o.ambito} | ${o.tipo ?? "—"} | ${o.origen_objetivo ?? "—"} | ${o.tipo_objetivo ?? "—"} | ${o.periodo_aplicacion ?? "—"} | ${o.periodo_base ?? "—"} | ${o.meta ? corto(o.meta, 60) : "sin meta publicada"} | ${ETIQUETA[fuenteDe(o)]} ${paginasTxt(o.paginas)} | ${objs.some((x) => x.nombre === o.nombre) ? "ya está" : "por escribir"} |`);
for (const o of OBJETIVOS.filter((x) => x.nota)) console.log(`- Nota de «${o.nombre}»: ${o.nota}`);

const CUESTIONARIOS = D.cuestionarios ?? [];
const cuests = leer(await db.from("cuestionarios_respuestas").select("hoja, pregunta_orden, respuesta").eq("reporte_id", reporte.id), "cuestionarios");
const cuestEstado = (c) => { const x = cuests.find((y) => y.hoja === c.hoja && y.pregunta_orden === c.orden); return !x ? "por escribir" : x.respuesta === c.respuesta ? "ya está" : "TIENE OTRA RESPUESTA: no se toca"; };
console.log("\n## Cuestionarios\n");
console.log("| Hoja | # | Respuesta | Páginas | Estado |");
console.log("|---|---|---|---|---|");
for (const c of CUESTIONARIOS) console.log(`| ${c.hoja} | ${c.orden} | ${corto(String(c.respuesta), 70)} | ${ETIQUETA[fuenteDe(c)]} ${paginasTxt(c.paginas)} | ${cuestEstado(c)} |`);

if ((D.otros_pendientes ?? []).length) {
  console.log("\n## Otros pendientes a propósito\n");
  for (const o of D.otros_pendientes) console.log(`- ${o}`);
}

const porEscribir = {
  solicitudes: filas.filter((f) => f.p.tipo !== "pendiente" && !f.hecho).length,
  perfil: perfilEstado === "por escribir" ? 1 : 0,
  registros: REGISTROS.filter((r) => !regs.some((x) => x.nombre === r.nombre)).length,
  objetivos: OBJETIVOS.filter((o) => !objs.some((x) => x.nombre === o.nombre)).length,
  cuestionarios: CUESTIONARIOS.filter((c) => cuestEstado(c) === "por escribir").length,
};
const total = Object.values(porEscribir).reduce((a, b) => a + b, 0);
console.log(`\nPor escribir: ${Object.entries(porEscribir).map(([k, v]) => `${k} ${v}`).join(" · ")} (${total} en total).`);
if (!aplicar) { console.log("Revisión terminada. Nada se escribió."); process.exit(0); }
if (!total) { console.log("Nada que hacer: la precarga ya está."); process.exit(0); }

// --- Aplicar ------------------------------------------------------------------------------------------------------------
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const resp = (await rl.question(`\nEscribe el ref de ${destino} para precargar ${total} cosas en «${TENANT_SLUG}» ${EJERCICIO}: `)).trim();
rl.close();
if (resp !== cfg.ref) salir("No coincide; no se escribió nada.");

// 1. Perfil
if (porEscribir.perfil) {
  const r = await db.from("perfil_emisor").upsert({ tenant_id: tenant.id, criterio_cuantificacion: crit.texto, actualizado_por: yo.id, actualizado_en: new Date().toISOString() }, { onConflict: "tenant_id" });
  if (r.error) salir(`perfil: ${r.error.message}`);
  await log(tenant.id, "perfil_emisor", tenant.id, { objeto: "perfil", campo: "criterio_cuantificacion", fuente: ETIQUETA[fuenteDe(crit)], paginas: crit.paginas });
  console.log("  ✓ Perfil: criterio de cuantificación");
}

// 2. Registro de clima
for (const [i, r] of REGISTROS.entries()) {
  if (regs.some((x) => x.nombre === r.nombre)) continue;
  const ins = await db.from("registros_clima").insert({ reporte_id: reporte.id, tipo: r.tipo, nombre: r.nombre, descripcion: r.descripcion, horizontes: r.horizontes, orden: i, activo: true }).select("id").single();
  if (ins.error) salir(`registro «${r.nombre}»: ${ins.error.message}`);
  const v = await db.from("registros_clima_valores").insert({ registro_id: ins.data.id, ejercicio: EJERCICIO, cantidad_activos: r.valores.cantidad_activos, porcentaje: r.valores.porcentaje, notas: r.valores.notas, capturado_por: yo.id });
  if (v.error) salir(`valores de «${r.nombre}»: ${v.error.message}`);
  await log(tenant.id, "registros_clima", ins.data.id, { objeto: "registro de clima", nombre: r.nombre, fuente: ETIQUETA[fuenteDe(r)], paginas: r.paginas });
  console.log(`  ✓ Registro: ${r.nombre}`);
}

// 3. Objetivos
for (const [i, o] of OBJETIVOS.entries()) {
  if (objs.some((x) => x.nombre === o.nombre)) continue;
  const { detalle, paginas, nota, ...campos } = o;
  delete campos.fuente;
  const ins = await db.from("objetivos").insert({ reporte_id: reporte.id, orden: i, activo: true, ...campos }).select("id").single();
  if (ins.error) salir(`objetivo «${o.nombre}»: ${ins.error.message}`);
  if (detalle) {
    const d = await db.from("objetivos_detalle").insert({ objetivo_id: ins.data.id, ...Object.fromEntries(Object.entries(detalle).filter(([, v]) => v != null)) });
    if (d.error) salir(`detalle de «${o.nombre}»: ${d.error.message}`);
  }
  await log(tenant.id, "objetivos", ins.data.id, { objeto: "objetivo", nombre: o.nombre, fuente: ETIQUETA[fuenteDe(o)], paginas, nota: nota ?? null });
  console.log(`  ✓ Objetivo: ${o.nombre}`);
}

// 4. Solicitudes: evidencia (recorte), captura o extracto
async function asegurarEvidencia(sol, fuente, paginas, archivo, previa, periodoCubierto) {
  if (previa) return previa;
  const cuerpo = await recortar(fuente, paginas);
  const ruta = `${tenant.id}/${sol.id}/${archivo}`;
  const up = await admin.storage.from("evidencias").upload(ruta, cuerpo, { contentType: "application/pdf", upsert: true });
  if (up.error) salir(`storage ${archivo}: ${up.error.message}`);
  const previas = leer(await db.from("evidencias").select("version").eq("solicitud_id", sol.id), "versiones");
  const version = Math.max(0, ...previas.map((x) => x.version)) + 1;
  const ins = await db.from("evidencias").insert({
    solicitud_id: sol.id, version, archivo_path: ruta, nombre_original: archivo, periodo_cubierto: periodoCubierto,
    area_origen: sol.area_asignada, subido_por: yo.id,
    notas: `${MARCA} ${ETIQUETA[fuente]} (${D.fuentes[fuente].archivo}), ${paginasTxt(paginas)}, recortada del PDF publicado. Precarga ${EJERCICIO} por IRStrat (${D.fecha}).`,
  }).select("id, version").single();
  if (ins.error) salir(`evidencia ${archivo}: ${ins.error.message}`);
  // El contenido ya viene transcrito con su página: la lectura con el modelo no se pide.
  const om = await admin.from("evidencias_contenido").update({ estado: "omitido", mensaje: `Precarga ${EJERCICIO} por IRStrat (${D.fecha}): la cifra o el texto vienen transcritos de ${ETIQUETA[fuente]}, ${paginasTxt(paginas)}; no se lee con el modelo.` }).eq("evidencia_id", ins.data.id).eq("estado", "pendiente");
  if (om.error) salir(`lectura de ${archivo}: ${om.error.message}`);
  return ins.data;
}

for (const f of filas.filter((x) => x.p.tipo !== "pendiente" && !x.hecho)) {
  const { p, sol } = f;
  if (p.tipo === "cifra") {
    let n = 0;
    for (const g of f.grupos) {
      const pendientes = g.serie.filter((y) => !y.hecho);
      if (!pendientes.length) continue;
      const ev = await asegurarEvidencia(sol, g.fuente, g.paginas, g.archivo, g.evidencia, [...new Set(g.serie.map((x) => x.periodo))].sort().join("-"));
      for (const x of pendientes) {
        const c = await db.from("capturas_valor").insert({ solicitud_id: sol.id, evidencia_id: ev.id, valor: x.valor, unidad: p.unidad, periodo: x.periodo, capturado_por: yo.id, confirmado: true, justificacion: x.justificacion });
        if (c.error) salir(`captura ${f.orden} ${x.periodo}${x.parte ? ` ${x.parte}` : ""}: ${c.error.message}`);
        await log(tenant.id, "solicitudes", sol.id, { objeto: "captura", orden: f.orden, titulo: sol.titulo, periodo: x.periodo, parte: x.parte ?? null, valor: x.valor, unidad: p.unidad, archivo: g.archivo, fuente: ETIQUETA[g.fuente], paginas: g.paginas });
        n++;
      }
    }
    console.log(`  ✓ ${f.orden} ${corto(sol.titulo, 50)}: ${n} captura(s) (${f.grupos.map((g) => g.archivo).join(", ")})`);
    continue;
  }
  const ev = await asegurarEvidencia(sol, p.fuente, p.paginas, f.archivo, f.evidencia, String(EJERCICIO));
  const cont = leer(await db.from("evidencias_contenido").select("id").eq("evidencia_id", ev.id).single(), "contenido");
  // Con la llave de servicio, como poblar-demo: `authenticated` no tiene INSERT en sugerencias_captura (la aplicación
  // las escribe la cola de lectura y las decide fn_decidir_sugerencia).
  const s = await admin.from("sugerencias_captura").insert({
    solicitud_id: sol.id, tenant_id: tenant.id, evidencia_id: ev.id, contenido_id: cont.id, evidencia_version: ev.version, tipo: "texto",
    estado: "confirmada", extracto: p.extracto, cita: `${ETIQUETA[p.fuente]}, ${paginasTxt(p.paginas)}`,
    fuente: { documento: D.fuentes[p.fuente].archivo, fragmentos: p.paginas.map((pagina) => ({ fuente: { tipo: "pagina", pagina } })) },
    confianza: "alta", prompt_version: `precarga-${TENANT_SLUG}-${EJERCICIO}`, decidido_por: yo.id, decidido_en: new Date().toISOString(),
  });
  if (s.error) salir(`extracto ${f.orden}: ${s.error.message}`);
  await log(tenant.id, "solicitudes", sol.id, { objeto: "extracto", orden: f.orden, titulo: sol.titulo, valor: null, unidad: null, archivo: f.archivo, fuente: ETIQUETA[p.fuente], paginas: p.paginas });
  console.log(`  ✓ ${f.orden} ${corto(sol.titulo, 50)}: extracto (${f.archivo})`);
}

// 5. Cuestionarios
for (const c of CUESTIONARIOS.filter((x) => cuestEstado(x) === "por escribir")) {
  const r = await db.from("cuestionarios_respuestas").insert({ reporte_id: reporte.id, hoja: c.hoja, pregunta_orden: c.orden, respuesta: c.respuesta, notas: `${MARCA} ${ETIQUETA[fuenteDe(c)]}, ${paginasTxt(c.paginas)}.` });
  if (r.error) salir(`cuestionario ${c.hoja} ${c.orden}: ${r.error.message}`);
  await log(tenant.id, "cuestionarios_respuestas", null, { objeto: "cuestionario", hoja: c.hoja, pregunta: c.orden, fuente: ETIQUETA[fuenteDe(c)], paginas: c.paginas });
}
if (porEscribir.cuestionarios) console.log(`  ✓ Cuestionarios: ${porEscribir.cuestionarios} respuestas`);

console.log(`\n✓ Precarga aplicada (${total}). Segunda pasada sin --aplicar: «Por escribir: … (0 en total)».`);
