# Encargo: Planigrupo, alta como cliente real y precarga de 2025

Versión 1 · 11 de diciembre de 2026. Planigrupo LATAM, S.A.B. de C.V. (BMV: PLANI; centros comerciales; Naucalpan;
SASB IF-RE; forma de referencia «la Compañía») pasa de mockup a cliente real, como O'Donnell (encargo
`2026-11-10-odonnell-alta-real`).

**Responsable:** Esteban (con Claude Code)
**Rama:** `feat/planigrupo-alta-real` desde `dev/ajustes-sep26` (`48d44c8`). PR a `dev/ajustes-sep26` y de ahí a `main`.
**Referencia:**
- `CLAUDE.md` v1.16 §1, §3, §5, §6 y §9;
- encargo `odonnell-alta-real` (§5.4 usuarios del mockup, §5.5 precarga, §5.6 reparto por área);
- mapa `~/Downloads/mapa-planigrupo-2025.md`;
- fuentes en `normas/_fuentes/planigrupo/`, que no se versionan:
  - `planigrupo-formato-2025.pdf` (49 pp.; manda cuando las fuentes se contradicen);
  - `planigrupo-ias-2025.pdf` (96 pp.);
  - `politicas/`.

---

## 0. Paso 0 (lectura, 11/12/2026)

- **Mockup en staging** (según el script y las credenciales, sin consultar staging):
  - `planigrupo` / `PLG`;
  - 5 áreas y 7 cuentas;
  - reporte 2025 de 37 solicitudes con escena estándar;
  - sin Perfil y sin auditor.
- **Régimen** (Formato BMV 2025):
  - E5 «Sí» (p. 38);
  - S1.72.1 «Sí», sin reserva (p. 37); no hay párrafo de declaración, solo la pregunta y la respuesta;
  - adopción en 2025.
- **Verificación externa:** la carta de Vert (IAS p. 95) cubre GRI y SASB. No menciona el inventario de GEI, y el campo
  de cartas de verificación del Formato (p. 49) está vacío.
- **Objetivos:** 9 metas ASG en el IAS (pp. 83–85); el Formato declara solo el de Alcance 2 (pp. 6–9).
- **Alcance 3:**
  - seis categorías con cifra en el Formato (pp. 41–42): 1, 2, 3, 4, 5 y 7;
  - suman el total de 12,779.018 tCO2e (p. 39).
- **Selector de reporte:**
  - Matriz, semáforo de Cobertura, Excel de cobertura, tablero del portal, Registros, Objetivos, Bitácora y resumen
    diario filtran solo por tenant;
  - con un 2026 con solicitudes se mezclan los dos años;
  - los exportes (taxonomía, Formato, libro GRI/SASB, Word) sí filtran por reporte.
- **Hallazgo del alta:** `alta-cliente-real.mjs` no aplicaba `mueve`; en O'Donnell dejó dos áreas en 0 (corregido; ver
  `odonnell-alta-real` §5.6).

## 1. Decisiones de Esteban (11/12/2026)

1. **Cuenta de Legal:** `usuario6@planigrupo.example` para Legal y Gobierno Corporativo.
   - Se crea en el mockup antes del alta, con `crear-demo-prospecto --solo planigrupo`, sin tocar las otras contraseñas.
   - El área va al final, para que las cinco cuentas anteriores no cambien.
   - Excel de accesos v15.
2. **Noveno objetivo:** el de medidas de adaptación (≥ 50 % al 2030) se carga como climático desde el IAS, con la
   observación de que el Formato no lo declara. «Manda el Formato» aplica solo cuando las dos fuentes se contradicen.
3. **Declaración 2025:** pregunta y respuesta literales del Formato p. 37, marcadas como texto de la BMV
   (`declaracion_cumplimiento_fuente`, que va al evento de creación del reporte).
4. **Archivos:** los PDF van en `normas/_fuentes/<slug>/`, verificados por sha256; los JSON, en `scripts/alta/datos/<slug>/`.
5. **Objetivo de Alcance 2:** el origen y el tipo son campos distintos.
   - `tipo`: «Objetivo de emisiones de gases de efecto invernadero».
   - `origen_objetivo`: el Formato dice «Fijado por la entidad»; se guarda en la opción del campo, «Fijado por la Emisora»
     (la restricción de la columna solo admite esa opción o «Requerido por ley o regulación»).

**Observaciones a Planigrupo:**
- el avance publicado del objetivo de Alcance 2 es 5.7 %, pero de 4,607 a 4,543.9 tCO2e se calcula 1.37 %;
- declara cumplimiento sin reservas con los escenarios pendientes;
- el noveno objetivo no está en el Formato.

Quedan además en el mapa las de residuos (306-4 frente a 306-5), capacitación (11 frente a 11.65 frente a 11.46) y
energía no publicada en kWh. Se retiraron la antigua 8 (el 4,696.24 del Formato es Alcance 1 + 2 de 2025) y la antigua 5
(el Alcance 3 sí viene por categoría).

## 2. Fase 1: alta

- **`scripts/crear-demo-prospecto.mjs`:**
  - la entrada `planigrupo` suma el área «Legal y Gobierno Corporativo»;
  - la entrada lleva `alta_real`: mientras su slug sea de demostración el script la atiende (así se crea `usuario6`), y en
    cuanto es de un cliente real queda `retirado`;
  - con `--solo` sobre un retirado, sale con «Nada que hacer».
- **`scripts/alta/alta-cliente-real.mjs`:**
  - `mueve` en `reportes` y en `verificar`, que exige que ninguna área quede en 0;
  - paso nuevo `solicitudes` (`solicitudes_extra`): las cinco de políticas en el reporte 2025, área Legal, con
    responsable y enlaces GRI e IBSO por código exacto del catálogo;
  - `declaracion_cumplimiento_fuente`.
- **Datos:** `~/Downloads/planigrupo-alta/datos.json` (600; no se versiona).

| Orden | Solicitud | GRI | IBSO |
|---|---|---|---|
| 380 | Código de Ética | 2-23, 2-24, 2-26 | C.6 |
| 390 | Código de Ética para Terceros | 2-23, 2-24, 2-26 | C.6 |
| 400 | Política Anticorrupción | 2-23, 2-26 | C.6 |
| 410 | Política de Prevención de Lavado de Dinero | 2-23 | C.6 |
| 420 | Estatutos sociales: Consejo de Administración, comités y vigilancia | 2-9, 2-10 | C.1, C.3 |

- **Sin códigos NIIF:** con E5, la gobernanza de S1 no aplica.
- **GRI 205:** es del nivel medio y no está en el catálogo.
- **C.7 y C.8** quedan pendientes hasta que Planigrupo mande sus documentos.

## 3. Fase 2: precarga y políticas

- **`scripts/alta/precarga-cliente.mjs --tenant <slug> --ejercicio <año>`** sustituye a `precarga-odonnell-2025.mjs`:
  - fuentes por datos (archivo, ruta, sha256, etiqueta y prefijo);
  - series que mezclan fuentes, con una evidencia por fuente y juego de páginas;
  - fuente por registro, objetivo y cuestionario.

  Los datos de O'Donnell pasan a `scripts/alta/datos/odonnell/precarga-2025.json`, con las mismas etiquetas, prefijos y
  citas, así que lo ya precargado en staging se reconoce.
- **`scripts/alta/datos/planigrupo/precarga-2025.json`:** literal, con página.
  - 12 capturas:
    - GEI 2025 del Formato y 2024 del IAS;
    - Alcance 3 total y seis categorías;
    - plantilla;
    - agua (es extracción, como la publica el IAS);
    - residuos.
  - 10 extractos.
  - 3 riesgos físicos.
  - 9 objetivos.
  - 4 respuestas de cuestionario.
  - El criterio de 21(a).
  - 20 solicitudes pendientes, nunca en cero:
    - capacitación (el IAS se contradice);
    - rotación, energía, combustibles, ingresos sostenibles y consumo corporativo;
    - Alcance 3 categorías 6 y 13 (mencionadas sin cifra) y otras siete;
    - las cinco políticas, que se suben por el portal.
- **`scripts/alta/recortar-pdf.mjs`:** los Estatutos, pp. 17–29, en
  `normas/_fuentes/planigrupo/politicas/Estatutos_Consejo_Comites_Vigilancia_pp17-29.pdf`, reproducible (sha256
  `8f3fa0fa…`). Las páginas se revisaron a mano: la 17 abre el Capítulo III y la 29 cierra el Comité de Nominación.
- **`scripts/alta/subir-evidencias.mjs`** (antes `scripts/demo/subir-evidencias-demo-rh.mjs`):
  - nuevos `--tabla`, `--area`, `--ejercicio` y `--periodo`;
  - `--cliente-real`, obligatorio cuando el tenant no es de demostración;
  - tabla de Planigrupo en `scripts/alta/datos/planigrupo/politicas.json`.

**Deuda (antes del documento 2026):**
- el validador de GRI 2-5 para verificaciones de informe, no de inventario (`lib/suplemento/gri-sasb.ts`): hoy rechazaría
  «los indicadores GRI y SASB del informe fueron verificados»;
- `esObjetivoDeEmisiones` (`lib/formato/objetivos.ts`) exige «tCO2e» en la métrica, y la métrica literal del Formato no
  lo trae: el objetivo de Alcance 2 no entraría a las filas GEI del Formato aunque su `tipo` sea de emisiones;
- el selector de reporte en las pantallas que filtran solo por tenant (§0).

## 4. Registro

| Fecha | Qué | Resultado |
|---|---|---|
| 11/12/2026 | **Paso 0** (lectura) | Parada: decisiones |
| 11/12/2026 | **Lectura de staging** del reparto de O'Donnell y **corrección** (`corregir-reparto.mjs`, en `odonnell-alta-real` §5.6) | Parada |
| 11/12/2026 | **Fases 1 y 2**, probadas en el stack local. **Mockup:** creado con la entrada anterior (5 áreas, 7 cuentas); la entrada nueva crea el área de Legal y solo `usuario6` (7 contraseñas iguales, comparadas por huella). **Alta:** T, U, R y S aplicados; `verificar` todo en verde (6 áreas sin ninguna en 0: 20/3/2/5/7/5; 8 cuentas trasladadas; declaración literal; cinco políticas con sus enlaces); segunda pasada sin cambios; el mockup queda retirado. **Precarga O'Donnell:** la vieja escribe 45 y la nueva lee 0; la nueva desde cero escribe 45 y su segunda pasada da 0. **Precarga Planigrupo:** 39 por escribir; el primer aplicar se detuvo en `origen_objetivo` (la restricción de la columna) y, corregido el dato, retomó sin duplicar; segunda pasada en 0. **Políticas:** 5 subidas por el portal como `usuario6`, segunda pasada sin subidas; en local no hay llave del modelo, así que las propuestas fallan y los Estatutos esperan lectura por visión. Local limpio. Comandos de una sola sesión y tablas de revisar en `~/Downloads/planigrupo-alta/` | **Parada:** Esteban corre la sesión en staging |
| 11/12/2026 | **Revisión automática de Codex sobre `main` `8d90e91` (PR #77)**: un P2. En el objetivo de Alcance 2, `alcances_cubiertos` llevaba el texto del Formato («Alcance 2 (emisiones de GEI)»), que el editor de objetivos no reconoce y descarta al guardar. Revisé en código todos los campos cerrados de los datos (objetivos y registros, de Planigrupo y de O'Donnell) contra sus listas: el mismo defecto en `bruto_neto` («Emisiones brutas de GEI»); O'Donnell, limpio. Se guardan las opciones del campo y el literal va en la nota; `precarga-cliente.mjs` valida los campos cerrados antes de conectarse (prueba: los datos con el defecto se rechazan, sin escribir). Las revisiones automáticas al abrir #76 y #77 habían dado «sin hallazgos», pero se mezclaron sin esperarlas: regla de Esteban, ningún PR a `main` se mezcla sin esa revisión | PR a `main` con la revisión |
