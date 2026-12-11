#!/usr/bin/env node
// =============================================================================
// CORRECCIÓN DEL REPARTO POR ÁREA DE UN CLIENTE REAL (hallazgo del 11/12/2026, encargo odonnell-alta-real).
// alta-cliente-real.mjs repartía las solicitudes del reporte solo por el área de la plantilla (`mapa_areas`), sin las
// reasignaciones del mockup (`mueve`): en O'Donnell, Desarrollo y Construcción y Comercialización quedaron en 0.
// Lo corre Esteban en staging; Claude Code lo prueba solo en el stack local.
//
//   node --env-file=../vert-evidencia/.env.staging.local scripts/alta/corregir-reparto.mjs --destino staging --tenant odonnell \
//        --credenciales ../vert-evidencia/.credenciales-demo/seed-ewgnvjtjhvdltvkopptn.json [--aplicar]
//
// Datos: scripts/alta/datos/<tenant>/corregir-reparto.json (`mueve`: patrón del título → área; `eliminar`: solicitudes
// de prueba por reporte y comienzo del título).
//
// Qué hace (sin --aplicar solo revisa e imprime; con --aplicar pide el ref y escribe):
//   1. Reasigna: cada solicitud del reporte cuyo título casa con un patrón de `mueve` pasa al área indicada, con el
//      usuario de esa área del tenant real como responsable. No toca evidencias, capturas, comentarios ni estado: solo
//      `area_asignada` y `responsable_cliente_id`. Bitácora «solicitud_reasignada» con área y responsable de antes y de
//      después, el motivo y la fecha de la decisión.
//   2. Elimina las solicitudes de prueba de `eliminar`, con la regla del panel: solo «pendiente» y sin evidencias.
//      Bitácora «solicitud_eliminada» (la del panel), con el motivo.
//   3. Verifica: ninguna área del tenant queda con 0 solicitudes en el reporte, y lo de 1 y 2 quedó hecho.
// Se detiene sin escribir nada si un patrón no casa con exactamente una solicitud, si el área destino no es del tenant o
// no tiene exactamente un usuario de área activo, si el reporte está congelado o si una solicitud a eliminar tiene
// evidencia o no está pendiente. Idempotente: lo que ya está como dicen los datos no se toca.
//
// Sesión del staff del seed (admin@irstrat.example), como el panel: RLS activo. No imprime contraseñas, llaves ni URL.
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
const SCRIPT = "corregir-reparto.mjs";

const argv = process.argv.slice(2);
const opcion = (n) => { const i = argv.indexOf(n); return i === -1 ? null : argv[i + 1]; };
const salir = (m) => { console.error(`✗ ${m}`); process.exit(2); };
const destino = opcion("--destino");
const slug = opcion("--tenant");
const aplicar = argv.includes("--aplicar");
const cfg = DESTINOS[destino];
if (!cfg || !slug) salir("Uso: --destino <staging|local> --tenant <slug> [--credenciales <archivo>] [--datos <json>] [--aplicar]");
const URL_SB = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const ANON = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";
if (!cfg.prueba(URL_SB) || (destino !== "staging" && URL_SB.includes(DESTINOS.staging.ref))) salir(`NEXT_PUBLIC_SUPABASE_URL no es la de ${destino}.`);
if (!ANON) salir("Falta NEXT_PUBLIC_SUPABASE_ANON_KEY en el entorno.");

const archivo = opcion("--datos") ?? path.join(process.cwd(), "scripts/alta/datos", slug, "corregir-reparto.json");
if (!fs.existsSync(archivo)) salir(`No existe ${path.relative(process.cwd(), archivo)}.`);
const D = JSON.parse(fs.readFileSync(archivo, "utf8"));
if (!D.fecha_decision || !D.motivo || !Number.isInteger(D.reporte_ejercicio) || !Array.isArray(D.mueve)) salir("Los datos llevan fecha_decision, motivo, reporte_ejercicio y mueve.");
const MUEVE = D.mueve.map((m) => ({ ...m, rx: new RegExp(m.re.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i") }));
const ELIMINAR = D.eliminar ?? [];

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
console.log(`Destino: ${destino} · sesión de ${STAFF} · tenant «${slug}» · ${aplicar ? "APLICAR" : "revisar, sin escribir"} · decisión del ${D.fecha_decision}`);

const leer = (r, que) => { if (r.error) salir(`${que}: ${r.error.message}`); return r.data; };
const log = async (tenantId, accion, entidadId, detalle) => {
  const { error } = await db.rpc("fn_log_evento", { p_tenant_id: tenantId, p_usuario_id: yo.id, p_accion: accion, p_entidad: "solicitudes", p_entidad_id: entidadId, p_detalle: { ...detalle, via: SCRIPT } });
  if (error) salir(`bitácora (${accion}): ${error.message}`);
};
const corto = (s, n = 60) => (s.length > n ? `${s.slice(0, n - 1)}…` : s);

// --- Estado ------------------------------------------------------------------------------------------------------
const tenant = leer(await db.from("tenants").select("id, nombre, slug, es_demo, activo").eq("slug", slug).maybeSingle(), "tenant");
if (!tenant) salir(`No existe el tenant «${slug}».`);
if (tenant.es_demo) salir(`«${slug}» es de demostración: este script es para clientes reales.`);
const areas = leer(await db.from("areas_tenant").select("nombre, orden").eq("tenant_id", tenant.id).order("orden"), "áreas").map((a) => a.nombre);
const usuarios = leer(await db.from("perfiles_usuario").select("id, email, rol, area, activo").eq("tenant_id", tenant.id), "usuarios");
const reporteDe = async (ejercicio) => {
  const rs = leer(await db.from("reportes").select("id, nombre, ejercicio, estado").eq("tenant_id", tenant.id).eq("ejercicio", ejercicio), "reportes");
  if (rs.length !== 1) salir(`Se esperaba un reporte ${ejercicio} de «${slug}»; hay ${rs.length}.`);
  if (rs[0].estado === "congelado") salir(`El reporte ${ejercicio} está congelado: no se toca.`);
  return rs[0];
};
const reporte = await reporteDe(D.reporte_ejercicio);
const COLS = "id, titulo, area_asignada, responsable_cliente_id, estado, origen";
const solicitudesDe = async (reporteId) => leer(await db.from("solicitudes").select(COLS).eq("reporte_id", reporteId).order("orden"), "solicitudes");
const conteo = (sols) => Object.fromEntries(areas.map((a) => [a, sols.filter((s) => s.area_asignada === a).length]));
const imprimirConteo = (c) => { for (const a of areas) console.log(`  ${String(c[a]).padStart(3)}  ${a}${c[a] === 0 ? "   ← en 0" : ""}`); };

const sols = await solicitudesDe(reporte.id);
console.log(`\nReporte ${reporte.ejercicio} «${reporte.nombre}»: ${sols.length} solicitudes. Reparto actual:`);
imprimirConteo(conteo(sols));

// 1. Reasignaciones -----------------------------------------------------------------------------------------------
console.log("\n1. Reasignaciones");
const plan = [];
for (const m of MUEVE) {
  if (!areas.includes(m.area)) salir(`«${m.area}» no es un área de «${slug}».`);
  const casan = sols.filter((s) => m.rx.test(s.titulo));
  if (casan.length !== 1) salir(`«${m.re}» casa con ${casan.length} solicitudes del reporte (se espera 1). No se escribió nada.`);
  const s = casan[0];
  const deArea = usuarios.filter((u) => u.activo && u.area === m.area && u.rol === "cliente");
  if (deArea.length !== 1) salir(`El área «${m.area}» tiene ${deArea.length} usuarios de área activos (se espera 1). No se escribió nada.`);
  const resp = deArea[0];
  const [ev, cap] = await Promise.all([
    db.from("evidencias").select("id", { count: "exact", head: true }).eq("solicitud_id", s.id),
    db.from("capturas_valor").select("id", { count: "exact", head: true }).eq("solicitud_id", s.id),
  ]);
  const hecho = s.area_asignada === m.area && s.responsable_cliente_id === resp.id;
  const antes = usuarios.find((u) => u.id === s.responsable_cliente_id);
  console.log(`  ${hecho ? "✓" : "→"} ${corto(s.titulo)} · ${s.estado} · ${ev.count ?? 0} evidencia(s), ${cap.count ?? 0} captura(s)`);
  console.log(`      ${hecho ? "ya en" : `${s.area_asignada} (${antes?.email ?? "sin responsable"}) →`} ${m.area} (${resp.email})`);
  if (!hecho) plan.push({ s, m, resp, antes });
}

// 2. Eliminaciones ------------------------------------------------------------------------------------------------
console.log("\n2. Solicitudes de prueba por eliminar");
const borrar = [];
for (const e of ELIMINAR) {
  const r = await reporteDe(e.reporte_ejercicio);
  const casan = (await solicitudesDe(r.id)).filter((s) => s.titulo.startsWith(e.titulo_empieza));
  if (casan.length > 1) salir(`«${e.titulo_empieza}» casa con ${casan.length} solicitudes del reporte ${r.ejercicio}. No se escribió nada.`);
  if (!casan.length) { console.log(`  ✓ reporte ${r.ejercicio}: «${corto(e.titulo_empieza)}» ya no está`); continue; }
  const s = casan[0];
  const { count } = await db.from("evidencias").select("id", { count: "exact", head: true }).eq("solicitud_id", s.id);
  if ((count ?? 0) > 0 || s.estado !== "pendiente") salir(`«${corto(s.titulo)}» tiene ${count ?? 0} evidencia(s) y estado «${s.estado}»: el panel solo elimina «pendiente» sin evidencia. No se escribió nada.`);
  console.log(`  → reporte ${r.ejercicio}: «${corto(s.titulo, 80)}» · ${s.area_asignada} · ${s.estado} · origen ${s.origen} · sin evidencias`);
  borrar.push({ s, e, r });
}

// Reparto que quedaría ---------------------------------------------------------------------------------------------
const despues = sols.map((s) => { const p = plan.find((x) => x.s.id === s.id); return p ? { ...s, area_asignada: p.m.area } : s; });
const cDespues = conteo(despues);
console.log(`\nReparto ${aplicar ? "esperado" : "que quedaría"} del reporte ${reporte.ejercicio}:`);
imprimirConteo(cDespues);
const ceros = areas.filter((a) => cDespues[a] === 0);
if (ceros.length) salir(`Con la corrección, ${ceros.length} área(s) siguen en 0 (${ceros.join(", ")}): revisa «mueve». No se escribió nada.`);

if (!aplicar) { console.log(`\nRevisión terminada: ${plan.length} reasignación(es) y ${borrar.length} eliminación(es). Nada se escribió.`); process.exit(0); }
if (!plan.length && !borrar.length) { console.log("\nNada que hacer: todo está como dicen los datos."); process.exit(0); }
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ref = (await rl.question(`\nEscribe el ref de ${destino} para reasignar ${plan.length} y eliminar ${borrar.length} solicitud(es) de «${slug}»: `)).trim();
rl.close();
if (ref !== cfg.ref) salir("No coincide; no se escribió nada.");

for (const { s, m, resp, antes } of plan) {
  const u = await db.from("solicitudes").update({ area_asignada: m.area, responsable_cliente_id: resp.id }).eq("id", s.id).select("id");
  if (u.error || u.data?.length !== 1) salir(`«${corto(s.titulo)}»: ${u.error?.message ?? `${u.data?.length ?? 0} filas`}. Lo anterior quedó escrito; corre de nuevo sin --aplicar.`);
  await log(tenant.id, "solicitud_reasignada", s.id, {
    titulo: s.titulo, reporte: reporte.ejercicio, area_anterior: s.area_asignada, area: m.area,
    responsable_anterior: antes?.email ?? null, responsable: resp.email, motivo: D.motivo, fecha_decision: D.fecha_decision,
  });
  console.log(`  ✓ ${corto(s.titulo)} → ${m.area}`);
}
for (const { s, e, r } of borrar) {
  const d = await db.from("solicitudes").delete().eq("id", s.id).select("id");
  if (d.error || d.data?.length !== 1) salir(`eliminar «${corto(s.titulo)}»: ${d.error?.message ?? `${d.data?.length ?? 0} filas`}.`);
  await log(tenant.id, "solicitud_eliminada", s.id, { titulo: s.titulo, estado: s.estado, reporte: r.ejercicio, motivo: e.motivo, fecha_decision: D.fecha_decision });
  console.log(`  ✓ eliminada del reporte ${r.ejercicio}: ${corto(s.titulo)}`);
}

// 3. Verificación --------------------------------------------------------------------------------------------------
console.log("\n3. Verificación");
const fin = await solicitudesDe(reporte.id);
const cFin = conteo(fin);
imprimirConteo(cFin);
const fallas = [];
const ok = (c, msg) => { if (!c) fallas.push(msg); console.log(`  ${c ? "✓" : "✗"} ${msg}`); };
ok(fin.length === sols.length, `el reporte ${reporte.ejercicio} conserva sus ${sols.length} solicitudes`);
ok(areas.every((a) => cFin[a] > 0), "ninguna área en 0");
for (const { s, m, resp } of plan) { const x = fin.find((y) => y.id === s.id); ok(x?.area_asignada === m.area && x?.responsable_cliente_id === resp.id, `${corto(s.titulo, 50)} en ${m.area}`); }
for (const { s } of borrar) { const { count } = await db.from("solicitudes").select("id", { count: "exact", head: true }).eq("id", s.id); ok((count ?? 0) === 0, `eliminada: ${corto(s.titulo, 50)}`); }
console.log(fallas.length ? `\n✗ ${fallas.length} comprobación(es) en rojo.` : "\n✓ Corrección aplicada y verificada.");
process.exit(fallas.length ? 1 : 0);
