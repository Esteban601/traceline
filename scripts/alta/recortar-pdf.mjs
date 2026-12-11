#!/usr/bin/env node
// =============================================================================
// RECORTE DE UN PDF por páginas físicas, reproducible (fechas fijas: el mismo origen da el mismo sha256).
// Primer uso (planigrupo-alta-real, 11/12/2026): los Estatutos de Planigrupo, pp. 17–29 (Capítulo III, Consejo de
// Administración, cl. 13–21; Capítulo IV, Comité de Auditoría y Prácticas Societarias y Comité de Nominación, cl. 22–23,
// con la vigilancia), para subirlos como evidencia corta.
//
//   node scripts/alta/recortar-pdf.mjs --origen <pdf> --paginas 17-29 --salida <pdf> [--titulo "<título>"] [--sha256 <esperado>]
//
// No sube nada ni toca la base. Imprime páginas, tamaño y sha256; con --sha256, falla si no coincide.
// =============================================================================
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { createRequire } from "node:module";

const { PDFDocument } = createRequire(path.join(process.cwd(), "package.json"))("pdf-lib");
const argv = process.argv.slice(2);
const opcion = (n) => { const i = argv.indexOf(n); return i === -1 ? null : argv[i + 1]; };
const salir = (m) => { console.error(`✗ ${m}`); process.exit(2); };
const origen = opcion("--origen"), salida = opcion("--salida"), rango = opcion("--paginas");
const m = rango?.match(/^(\d+)-(\d+)$/);
if (!origen || !salida || !m) salir("Uso: --origen <pdf> --paginas <desde-hasta> --salida <pdf> [--titulo <texto>] [--sha256 <esperado>]");
const [desde, hasta] = [Number(m[1]), Number(m[2])];
if (!fs.existsSync(origen)) salir(`No existe ${origen}.`);
const doc = await PDFDocument.load(fs.readFileSync(origen), { ignoreEncryption: true });
if (desde < 1 || hasta < desde || hasta > doc.getPageCount()) salir(`Rango fuera del documento (${doc.getPageCount()} pp.).`);
const out = await PDFDocument.create();
for (const p of await out.copyPages(doc, Array.from({ length: hasta - desde + 1 }, (_, i) => desde - 1 + i))) out.addPage(p);
const fecha = new Date("2026-12-11T00:00:00Z");
if (opcion("--titulo")) out.setTitle(opcion("--titulo"));
out.setCreationDate(fecha); out.setModificationDate(fecha); out.setProducer(`TRACELINE (recorte de pp. ${desde}–${hasta})`); out.setCreator("TRACELINE");
const buf = Buffer.from(await out.save({ useObjectStreams: false }));
const sha = crypto.createHash("sha256").update(buf).digest("hex");
if (opcion("--sha256") && opcion("--sha256") !== sha) salir(`sha256 ${sha} no es el esperado (${opcion("--sha256")}). No se escribió.`);
fs.writeFileSync(salida, buf);
console.log(`${path.basename(salida)}: ${out.getPageCount()} pp., ${Math.round(buf.length / 1024)} kB, sha256 ${sha}`);
