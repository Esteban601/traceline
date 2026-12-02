# TRACELINE · Fase A · Generador de Suplemento NIIF S1 / S2

Especificación para revisión interna. **Versión 0.63** · 2 de diciembre de 2026.

**Cambios respecto a 0.62** (decisión de Esteban del 2/12/2026): §10, el mockup de prospecto GIS (Grupo Industrial
Saltillo) creado en staging, con el corte de red del primer intento y su reparación, y el Excel de accesos v14. Corregida
antes del merge (PR #75): la reparación de `asegurarReporte` se pide con `--completar-reporte --solo <slug>`; la falta
de la fila de bitácora no sirve de señal, porque los 19 mockups anteriores al 6/10/2026 tampoco la tienen.

**Cambios respecto a 0.61** (decisión de Esteban del 22/11/2026): §10, los nueve PDF de Fondo de Fondos subidos a sus
nueve solicitudes de demostración en el mockup de staging, con la lectura que propone el extracto.

**Cambios respecto a 0.60** (decisión de Esteban del 19/11/2026): §10, las nueve solicitudes de demostración de Fondo de
Fondos creadas y ligadas en su propio mockup de staging.

**Cambios respecto a 0.59** (despliegue v48): §10, registro del release v46 de staging (v48: catálogo IBSO y etiqueta
«Precarga por IRStrat»), con el ligado IBSO y el nombre del mockup de O'Donnell.

**Cambios respecto a 0.58** (encargo odonnell-alta-real, Fase 3): §10, precarga 2025 de O'Donnell aplicada en staging.

**Cambios respecto a 0.57** (encargo odonnell-alta-real, Fase 2): §10, alta de O'Donnell como cliente real en staging;
staging queda con 23 tenants, 21 de demostración y 2 reales.

**Cambios respecto a 0.56** (despliegue v47): §10, registro del release v45 de staging (v47), con el resultado del día.

**Cambios respecto a 0.55** (despliegue combinado v44+v45+v46, decisión de Esteban del 10/11/2026): §10, registro del
release v44 de staging cerrado (un solo release para v44, v45 y v46), con los cuatro rojos de la comprobación explicados;
§6.1, regla «regenerar solo esa fila» (nunca una corrida completa sobre un documento ya leído).

**Cambios respecto a 0.54** (cierre del demo v6, decisión de Esteban): §10, «Deudas conocidas»: el encargo
`sintesis-de-padres-por-regla`, `correccion-puntual-de-bloque-aprobado` en cola y K43 como deuda de datos del demo.

**Cambios respecto a 0.53** (decisión de Esteban del 10/11/2026): §10, v44, v45 y v46 van en **un solo despliegue**
desde `main` (`b13998e`), con las cinco migraciones en un `db push`; runbook `2026-11-10-runbook-v46.md` (versión 2).

**Cambios respecto a 0.52** (encargo 2026-11-10-s1-72-reserva-y-emisora): §10, registro de v46 (pendiente), con la
migración de la declaración de cumplimiento, después de v45 (que pasa a desplegarse desde `a098c7f`).

**Cambios respecto a 0.51** (encargo 2026-10-31-catalogo-gri-sasb, cierre): §10, registro de v45 (pendiente), con las
tres migraciones del catálogo, después de v44.

**Cambios respecto a 0.50** (encargo 2026-10-31-catalogo-gri-sasb, Fase 1): §10, deuda conocida
«relleno-norma-pilar-gri-sasb».

**Cambios respecto a 0.49** (encargo 2026-10-29-perfil-declaraciones-alta, cierre): §10, registro de v44 (pendiente),
con la migración del encargo y sin plantilla.

**Cambios respecto a 0.48** (despliegue v43): §10, registro de v43 cerrado con el resultado del día.

**Cambios respecto a 0.47** (encargo 2026-10-28-formato-respuesta-por-inciso, cierre): §10, registro de v43
(pendiente), con las dos migraciones del encargo y sin plantilla.

**Cambios respecto a 0.46** (despliegue v42): §10, registro de v42 cerrado con el resultado del día.

**Cambios respecto a 0.45** (encargo 2026-10-26-formato-afirmaciones-y-voz, Fase 5): §10, el registro de v42 agrega la
cuarta migración (`20261027120000_perfil_fideicomitente_administrador`) y el reemplazo de la plantilla del Formato
electrónico en Storage de staging.

**Cambios respecto a 0.44** (encargo 2026-10-26-carga-lectura-primero): §10, el registro de v42 agrega la carga en dos
momentos, la corrección de la lectura de escaneados y la regla de total frente a parciales (`sug-num-3`), la tercera
migración (`20261026120000`) y la comparación de privilegios de `service_role` antes de migrar.

**Cambios respecto a 0.43** (encargo 2026-10-24-deuda-s2-formato, Fase 4): §10, registro de v42 (preparado; staging
después de la lectura externa), con el cambio de porcentajes de Cobertura y la regeneración completa de respuestas.

**Cambios respecto a 0.42** (encargo 2026-10-24-deuda-s2-formato, Fase 2, aprobada por Esteban):
- §6.1, «No aplica · E5»: texto nuevo, sin «sección en el suplemento».
- Catálogo: códigos padre `NIIF S2 13 (a)a(b)`, `14 (a)(i)a(v)`, `16 (b)a(d)` y `22 (a)a(b)` (migración
  `20261024130000_catalogo_padres_fase3`). En Cobertura, todos los códigos padre (los de 25(a), S1 44(a), 36(a)–(d) y
  36(e), y estos cuatro) son filas de agrupación y no entran a conteos ni porcentajes.
- Respuestas: tercera persona obligatoria (el validador rechaza la primera del plural) y reuso solo con el mismo pedido
  (firma de la descripción y los hechos en la versión de prompt).
- §3 y Anexo A: el bloque 10 cita además `NIIF S2 21(a)` (alta en el catálogo, migración
  `20261024120000_catalogo_s2_21a`); responde la fila 100 del Formato electrónico.

**Cambios respecto a 0.41:** §10, registro del despliegue v41 a staging.

**Cambios respecto a 0.40** (encargo 2026-10-13-excel-respuestas-narrativas; revisión externa del Excel de taxonomía,
aprobada por Esteban como cambio de alcance):
- §6.1 nuevo, Excel de taxonomía con respuestas: tabla `respuestas_datapoint`, regla de publicación (respuestas solo
  del último documento aprobado; «En preparación» en borrador), incisos bajo su padre.
- §6.1, alivios en las hojas de datos: con C4 no se exporta Alcance 3 (total ni categorías), con C3 no se exportan
  comparativos del año anterior y con E5 no se exportan las hojas de NIIF S1; las celdas dicen «No revelado · alivio
  C4/C3/E5», en borrador y en aprobado, igual que el Word.
- §6.1, hoja «Leyenda» nueva: las hojas de datos son capturas validadas y salen con o sin suplemento; la columna
  «Respuesta», solo desde documento aprobado.
- §6.1, marcadores en los Excel: «Pendiente: …» en texto plano en la taxonomía y celda vacía en el Formato
  electrónico; la base conserva `[Pendiente: … — …]` (CLAUDE.md §5, 1.10).
- §6.1, «No aplica · E5»: sin sección en el suplemento; el texto remite al párrafo de NIIF S2.
- §3, Word: la numeración de las secciones es consecutiva entre las que van en el documento (sin saltos por
  editoriales apagados o bloques fuera); las remisiones «Ver sección N» del Excel usan esa numeración.

**Cambios respecto a 0.39:** §10, registro del despliegue v40 a staging.

**Cambios respecto a 0.38** (cierre del Paso 4 de v40):
- §6, validador cruzado: una observación guardada del validador (remisión sin ancla o texto reescrito) se descarta si
  su cita ya no está en el texto actual del bloque (`citaVigente`).
- Anexo A: el cambio del Excel de taxonomía (18 filas de incisos en la plantilla), medido en el ensayo de v40.

**Cambios respecto a 0.37** (decisiones de Esteban del 13 de octubre de 2026, antes de v40):
- §6, generador: **los validadores de datos fallan; los de colocación degradan.**
- §6, cierre: la reserva del cierre lleva un identificador y se renueva en cada verificación; la reapertura en `generar`
  la toma después de revisar las ediciones a mano.

**Cambios respecto a 0.36** (cierre del Paso 5c, decisión de Esteban):
- §6, rúbrica externa: 3.9 el 9 de octubre y coherencia 4 el 11 de octubre; criterio de cierre cumplido.
- §6, libro: los hechos con sujeto de gerencia son del bloque 17. `recalcular-duenos.mjs` aplica la regla a un libro
  existente sin volver a extraer.
- §6, cierre: cierres dirigidos (un pendiente a varias secciones, verificado; un pendiente duplicado que remite).
- §6, validador cruzado: un pendiente que es toda la oración ya no pega la oración anterior a la remisión siguiente.

**Cambios respecto a 0.35** (respuestas de Esteban al Paso 5c):
- §5: catálogo partido en incisos, aplicado en dev (migración `20261007170000`). Migraciones `20261008130000`
  (tipo «tramite») y `20261008140000` (tipo «declaracion_negativa»).
- §6, libro (`libro-v16`):
  - **Trámites de acta**, con lista cerrada: solicitar un informe, designar delegados, aprobar el orden del día o el
    acta, convocar. Quedan fuera del documento.
  - **Declaraciones negativas:**
    - el código las asigna por la expresión de negación;
    - hechos nuevos: el detalle de cada objetivo, el C5 no adoptado y la ausencia de planes previos en el primer año.
- §6, bloques (`hechos-v8`):
  - regla 21 y validador de declaraciones negativas omitidas;
  - «no aplica» heredado para 36(c) (sin objetivo neto) y 36(e)(i)–(iv) (sin uso previsto de créditos); sin dato,
    queda «pendiente» con la pregunta.
- §6, cierre de pendientes: Sonnet 5.5 verifica (responde / parcial / no responde); solo «responde» sustituye, por
  código.
- §7: la revisión muestra los incisos bajo su código padre. Las tablas de exposición llevan la unidad que dicen las
  notas de la emisora.

**Cambios respecto a 0.34** (Paso 5c, tercera revisión externa `revision-externa-2026-10-08.md`):
- §5: migración `20261008120000`, que agrega el origen «automatica» al historial de bloques.
- §6, generador (`hechos-v7`, libro `libro-v12`):
  - **Cierre de pendientes por código.** POST `…/cierre`, antes de la coherencia. Sustituye el marcador por una
    remisión al bloque dueño que lo afirma. Cada cierre lleva la nota «Confirmar la remisión».
  - **Cambios de proceso a nivel documento:**
    - el bloque de 25(a)(vi) recibe todos los cambios del ejercicio;
    - el validador cruzado señala los «sin cambios» sobre procesos y los cambios omitidos.
  - **Cifras huérfanas en tablas:** nota «cifra sin explicación».
  - **Mapa del documento:** número, título exacto y lo que cubre cada bloque; las remisiones se escriben desde ahí.
  - **Reglas nuevas del prompt:**
    - 19, sin relleno;
    - 20, sin calificativos sin sustento;
    - el documento sugerido no puede ser uno que ya está entre las fuentes.
  - **Editoriales sin material:** «no aplica» con aviso.
  - **Hechos de exposición:** el libro lee las notas de cada registro de clima.
  - **«Por conciliar»:** solo para un excluyente sin unanimidad.
  - **Glosario:** no sustituye la cola de un nombre canónico tras «de».
- §7, Word:
  - sin códigos normativos (se quedan en la cobertura de la revisión);
  - booleanos como «Sí/No»;
  - tabla de emisiones solo en CO2e, rotulada por alcance;
  - títulos de 23 («Esfuerzos indirectos…») y 30 («Método de medición y datos de entrada»).
- Plantilla del bloque 2 condicional al alivio E4.

**Cambios respecto a 0.33** (decisiones de Esteban sobre la corrida 2 del Paso 5b):
- §6, validador cruzado: deja de reintentar bloques. Sus discrepancias van a la pasada de coherencia como
  observaciones de código, destacadas y con enlace a los dos bloques.
- §6, libro (`libro-v11`): veredicto **«por_conciliar»** (migración `20261007180000`). Un grupo cuyo veredicto no
  tiene ningún par con los tres votos de acuerdo es inestable: no es excluyente ni compatible, el bloque no marca
  pendiente ni elige versión, y la nota se lo dice al revisor (prompt `hechos-v5`).
- Esfuerzo: se queda en high (A/B del 7 de octubre registrado en el encargo).
- §7, revisión: cada bloque se abre desde un enlace `#bloque-N`.

**Cambios respecto a 0.32** (cierre del Paso 5b, correcciones aprobadas por Esteban):
- §6, validador cruzado: valida remisiones (`remisiones.ts`). Solo se remite al bloque dueño del hecho y si lo afirma;
  un destino ausente, un pendiente o el hecho de otro bloque se rechazan. Regla 12 del prompt (`hechos-v4-2026-10-07`).
- §6, libro (`libro-v10-2026-10-07`):
  - dueño por taxonomía (la fuente responde a un solo bloque) y, si no, por los requisitos del catálogo cuando la
    ventaja es clara; el modelo decide lo que queda;
  - contradicciones con tres votos consolidados por par de hechos;
  - prueba de estabilidad con dos métricas: conjunto (≤ 2 %) y mismo dueño (≥ 98 %).
- La ruta del bloque acepta `esfuerzo` para el A/B (solo el equipo de IRStrat); el default sigue en high.
- Catálogo partido en incisos: rama `feat/catalogo-incisos`, pendiente de la revisión de los códigos. Al desplegarla,
  **el Excel de taxonomía cambia en filas (+18): es una diferencia esperada**.
Referencia de resultado esperado: Informe Anual de Sostenibilidad NIIF S1 y S2 2025 de CADU (41 págs.).

**Cambios respecto a 0.31** (encargo `docs/encargos/2026-10-06-suplemento-calidad.md`, Paso 5b, segunda revisión
externa `revision-externa-2026-10-07-b.md`):
- §5: migraciones `20261007160000` (`hechos.oracion`, `alcance`, `veredicto`, `conciliacion`; rango `narrativo`;
  `documentos_bloques.anclas`) y `20261007161000` (alcance `entidad`). Las dos llaman a la barrera.
- §6, libro estable (`libro-v7-2026-10-07`):
  - **Oraciones partidas por código** (`oraciones.ts`). El modelo solo clasifica; el extracto es la oración.
  - **Fuentes obligatorias:** en las de rango validado, perfil y narrativo entra toda oración; solo los adjuntos se
    filtran por pertinencia.
  - **Alcance por hecho:** clima, entidad, sostenibilidad general o genérico. Lo genérico de un adjunto se descarta;
    con E5, también la sostenibilidad general.
  - **Rango `narrativo`** para la Carta de la Dirección: no sostiene una afirmación por sí solo.
  - **Organigrama como árbol** (nodo, padre, nivel), verificado contra la transcripción de la imagen.
  - **Contradicciones decididas una vez** en el libro:
    - «excluyente» (otra cifra; la misma facultad en dos órganos; un hecho sin constancia documental) → marcador;
    - «secuencia» (un documento registra el paso posterior) y «compatible» → redacción conciliada y nota.
  - **Los bloques de plantilla no son dueños de hechos.**
  - **Prueba de estabilidad** (`estabilidad-libro.mjs`): dos corridas, umbral de 2 %; resultado 0.77 %.
- §6, bloques (`hechos-v3-2026-10-07`):
  - el bloque recibe veredictos, no hechos crudos en conflicto;
  - regla «usa solo los hechos que respondan a un requisito»;
  - anclas `[hN]` por oración, guardadas aparte y quitadas del texto publicable;
  - validadores de cambios de proceso negados, de incisos inexactos (donde el catálogo agrupa incisos) y de requisito
    cubierto solo con narrativos;
  - notas y cobertura compactas; referencias de una línea y contradicciones una vez por grupo.
- §6, validador cruzado (`cruzado.ts`, GET `…/cruzado`):
  - qué detecta: un pendiente de lo que otro bloque afirma, otra cifra para la misma clave y remisiones a una
    plantilla;
  - un reintento por bloque discrepante, con el veredicto;
  - lo que queda pasa a la coherencia como observación de código.
- §7, revisión: la cobertura se rotula «juicio del generador», con el texto del requisito tomado del catálogo, y hay
  una sección de anclas por oración.
- Plantillas: la forma de referencia del glosario sustituye a «la Entidad».

**Cambios respecto a 0.30** (encargo `docs/encargos/2026-10-06-suplemento-calidad.md`, Paso 5, punto 4):
- §5: migración `20261007150000` (`perfil_emisor.glosario`).
- §6, modo libro (`hechos-v2-2026-10-07`):
  - **Glosario del emisor:** va en la capa estable. Se sustituye por código en el texto y en la tabla, y la diferencia
    queda en una nota.
  - **Validadores deterministas:**
    - rangos contra la matriz del Perfil;
    - hechos de otro bloque reescritos en vez de remitidos (sin contar nombres ni terminología de la norma, y con
      al menos dos frases de 8 palabras);
    - misma cifra para el mismo hecho, revisada dentro de la pasada de coherencia como «verificado por código».
  - **Notas en tres cubetas:** decisiones del emisor (con etiquetas «contradicción» y «por conciliar»), revelación
    voluntaria y defectos de insumo.
  - **Caché compartido:** la capa estable es igual para todos los bloques y los requisitos van en la volátil.
  - **Pre-vuelo del documento:** se muestra en la pantalla del generador, junto al botón del libro, y sus defectos
    de insumo llegan a cada bloque como «ya reportados».
- §6, libro v3: en un acta, el acuerdo resuelve su propuesta. Las contradicciones se comparan solo entre documentos
  distintos y sus explicaciones nombran las fuentes.

**Cambios respecto a 0.29** (encargo `docs/encargos/2026-10-06-suplemento-calidad.md`, Paso 5, puntos 1 a 3):
- §5: migraciones `20261007130000` (estado `reutilizado` del libro) y `20261007140000` (`cobertura` y `libro_id` en
  `documentos_bloques`).
- §6: libro v2 (extracción completa, segunda pasada de contradicciones por bloque dueño, «fuera del suplemento» y
  «exentas por alivio»); los bloques generan solo desde el libro, con la cobertura por subrequisito validada.

**Cambios respecto a 0.28** (encargo `docs/encargos/2026-10-06-suplemento-calidad.md`, Paso 5, primera parada;
revisión externa en `docs/suplemento-s1s2/revision-externa-2026-10-07.md`):
- §5: migración `20261007120000` (`libros_hechos`, `hechos`).
- §6: libro de hechos previo a la generación: fuentes, rango, verificación por código, bloque dueño y
  contradicciones. Los bloques todavía no generan desde él (pasos siguientes).
- La descripción de una solicitud deja de ser fuente: validado = capturas confirmadas, extractos confirmados y
  respuestas de cuestionarios (decisión de Esteban, 7 de octubre de 2026).

**Cambios respecto a 0.27** (encargo `docs/encargos/2026-10-06-suplemento-calidad.md`, Paso 4):
- §5: migración `20261006170000` (historial de versiones por bloque y versiones aprobadas).
- §6: historial, confirmación antes de regenerar una edición humana, Word aprobado con sus versiones y figura
  del organigrama.
- §9: A6 completo, frentes (2) y (3) hechos; queda el anexo de trazabilidad.
- El suplemento sigue fuera del alcance del auditor (decisión de Esteban, 6 de octubre de 2026).

**Cambios respecto a 0.26** (encargo `docs/encargos/2026-10-06-suplemento-calidad.md`, Paso 3):
- §3.2: texto del emisor sin reescribir en bloques editoriales (lo que estaba pendiente de (a)).
- §5: migraciones `20261006160000` (texto del emisor) y `20261006160100` (`observaciones_coherencia`).
- §6: pasada de coherencia al final de la generación.

**Cambios respecto a 0.25** (encargo `docs/encargos/2026-10-06-suplemento-calidad.md`, Paso 2):
- §3.2: los adjuntos del Perfil se leen (misma extracción y cola que las evidencias) y entran al generador como
  contexto citado por archivo y página; lo construido y lo que falta de (a).
- §4: estado de lectura de cada adjunto en el Perfil.
- §5: migración `20261006150000` (`perfil_emisor_adjuntos_contenido`).
- §9: A5b, frente (1), construido salvo la normalización sin resumir de textos ya redactados.

**Cambios respecto a 0.24** (encargo `docs/encargos/2026-10-06-suplemento-calidad.md`, Pasos 0 y 1):
- Anexo A: clase de cada bloque (normativo, editorial recomendado u opcional) con su párrafo de respaldo; tabla
  regenerada desde `bloques.ts`, con los códigos corregidos del catálogo (29(b) transición, 29(c) físicos) y sin
  `NIIF S2 30` en el bloque 34.
- §5: migración `20261006140000` (selección de editoriales).

**Cambios respecto a 0.23**:
- §10: registro de v39 (`901eae3`): sistema de alertas por correo.

**Cambios respecto a 0.22** (encargo `docs/encargos/2026-10-06-sistema-de-alertas.md`, Paso 3):
- §1: a la fecha no hay clientes en producción; Grupo Carso es un tenant de prueba con datos reales y sus banderas siguen
  apagadas por los datos.
- §11 nueva, «Notificaciones por correo»: la tabla completa de eventos, canales y destinatarios, con las reglas comunes
  (omisión, bitácora, tope, resumen diario). Sustituye al inventario del 6 de octubre, que se entregó en el chat.
- §5: dos migraciones aditivas del sistema de alertas.

**Cambios respecto a 0.21**:
- §10: registro de v38 (`003c957`): aprobar el Suplemento es solo del staff, también en el servidor.

**Cambios respecto a 0.20**:
- §10, «Los mockups solo llevan direcciones `.example`»: regla, y corrección de la cuenta de Bafar.

**Cambios respecto a 0.19**:
- §10, «Cuentas de los mockups: rotación cerrada»: riesgo aceptado de forma definitiva.

**Cambios respecto a 0.18**:
- §10, «Hueco conocido de la bitácora de los mockups»: las altas que hacía `crear-demo-prospecto.mjs` no
  quedaron en bitácora hasta el 6/10; no se rellenan.

**Cambios respecto a 0.17**:
- §10, «Jobs del Scheduler…»: el disparador de los recordatorios ya está identificado. Era el job del
  Scheduler de staging, editado por error el 5/10. Se agregan la causa y la lección. Corrige lo que 0.17 decía.

**Cambios respecto a 0.16**:
- §10: registro de v36 (`be2a3fe`, jobs sin variables en el comando).
- §10, «Jobs del Scheduler…»: en staging no existe un job de recordatorios del Scheduler. Los recordatorios
  corren a diario a las 13:00 UTC por un disparador sin identificar.
- §10, «Ambiente de pruebas en Heroku»: `traceline-dev` apunta al dev de Esteban (`kmjkoxecxcujxixlxwlb`);
  release v15.

**Cambios respecto a 0.15** (`hotfix/cron-sin-secreto`):
- §10, «Jobs del Scheduler sin variables en el comando»: los jobs llaman a `scripts/cron/llamar.mjs`; regla
  también en CLAUDE.md §6 (v1.8).
- §10, «Ambiente de pruebas en Heroku»: comando del job de la cola actualizado.

**Cambios respecto a 0.14** (encargo `docs/encargos/2026-10-05-generador-a-produccion.md`, Paso 6):
- §10: registro del despliegue v33 (release v34 de Heroku, `d2124d0`).
- §10, «Deudas conocidas»: las dos quedan resueltas por v33.
- §10, «Ambiente de pruebas en Heroku»: `traceline-dev` se conserva, con sus config vars por nombre y su propósito.

**Cambios respecto a 0.13** (encargo `docs/encargos/2026-10-05-generador-a-produccion.md`, Paso 1):
- §10, «Antes del merge a producción», punto 1: resuelto. Las 26 migraciones de `dev` que staging no tiene se
  renumeraron a `20261005120000 + n minutos`, con el mismo orden y contenido. El historial del proyecto dev se
  reconcilió con `migration repair` (`scripts/despliegue/renumerar-historial.sh`).
- §5: números nuevos, más tres migraciones:
  - `tenants.generador_activo`, con la unidad de `generaciones_mes_max` y su aplicación;
  - vitrina apagada en clientes reales;
  - repunte de enlaces de riesgos físicos separado de la corrección del catálogo.
- Corrección: eran ocho migraciones de captura sugerida, no nueve, y 26 en total, no 27. La novena que se contó,
  `20261004170000`, es la del hotfix v32.1, que ya estaba en staging.

**Cambios respecto a 0.12** (después del merge de captura sugerida en `dev`, PR #6):
- §10: el punto previo al merge pasa a llamarse «Antes del merge a producción» y tiene dos partes. La primera
  es el orden de migraciones, que ahora suma las ocho de captura sugerida (decía «nueve»; corregido en 0.14), más antiguas que la de v32.1. La
  segunda es la verificación de que ninguna evidencia de staging supera 25 MB.

**Cambios respecto a 0.11** (al cerrar el encargo de captura sugerida, `docs/encargos/2026-10-04-captura-sugerida.md`):
- §3.2 (d): el insumo de las evidencias de las solicitudes ya está construido; difiere de (c) en cómo se lee el PDF
  y en el caché.
- §3.3 nueva: captura sugerida (lectura de evidencias, sugerencia con fuente verificada, decisión humana,
  generador con citas a evidencias y validador de cifras).
- §5: ocho migraciones del encargo (decía «nueve»; corregido en 0.14).

**Cambios respecto a 0.10**:
- §10: registro de v32.1, solo base: el jefe de área puede entregar evidencia. Migración aplicada y verificada
  en staging el 5 de octubre de 2026.
- §10: regla nueva del guion, «Líneas base del despliegue»: van en `referencia/lineas-base/<release>/`.

**Cambios respecto a 0.9** (después de los releases v31 y v32):
- §10: registro de v31 (vitrina por emisora) y v32 (subida de evidencias de más de 1 MB).
- §10: nueva sección «Deudas conocidas»: los permisos de `service_role` difieren entre local y alojado, y
  `generaciones_mes_max` no se aplica en ningún sitio.

**Cambios respecto a 0.8** (después de los releases v29 y v30 y del merge de `main` en `dev/ajustes-sep26`):
- §10: registro de los releases v29 (rol auditor) y v30 (registro del auditor sin IP), y el conflicto del
  merge marcado como resuelto.
- §10: punto a resolver antes del merge de `dev` a `main`: 17 migraciones de `dev`, y la reparación de la
  barrera, son más antiguas que las de staging. Se resuelve con `--include-all` o renumerando (01/10/2026).

**Cambios respecto a 0.7** (antes del primer cambio de esquema en staging desde julio):
- §10: nueva sección «Ensayo de despliegue». Proyecto `traceline-ensayo` con datos reales copiados de
  staging, temporal. La copia la ejecuta una persona, y el proyecto queda fuera de `DEV_REFS_AUTORIZADOS`.

**Cambios respecto a 0.6** (al cerrar A5a, con el documento de 40 bloques corrido de extremo a extremo):
- El generador se reparte en tres vías según de dónde sale el texto —plantilla, perfil, datos— y once bloques
  llevan tabla armada por código antes de llamar al modelo (§6).
- Cola explícita, reclamo atómico y corte por tiempo con reloj propio (§6). Tres migraciones nuevas (§5).
- Dos reglas más de prompt: el marcador de pendiente no se anuncia y va integrado en su oración.
- `NIIF S2 10(d)` se cubre desde `perfil.horizontes`; el bloque 21 remite al 8 en vez de repetirlo.
- A5a marcado como completo, con fecha, y A5b acotado (§9).
- **E5 es alcance, no exención**: solo C4 apaga bloques (§6). Migración `20260921120000` (§5).
- A6 mínimo entregado; A6 completo y A5b acotados con lo que faltó al poblar el demo (§9).

**Cambios respecto a 0.5** (al cerrar A4):
- Esfuerzo de razonamiento configurable por tipo de bloque, con todo en `high` (§6).
- A1 a A4 marcados como completos, con fecha (§9).

**Cambios respecto a 0.4** (tras la prueba de extremo a extremo de A4 sobre el bloque 29):
- Orquestación asíncrona: la ruta reserva el bloque y responde; la generación corre en `after()`. Los tres
  textos de la primera versión tardaron 20–40 s, y el router de Heroku corta a los 30.
- Modelo por TIPO de bloque, no uno solo para todo.
- Cinco reglas nuevas de prompt (§6). Ninguno de los tres textos de la primera versión era publicable.
- Tabla de precios verificada, con fecha.
- Dos migraciones más en §5.

**Cambios respecto a 0.3** (tras construir el semáforo de A3b y cruzarlo con los datos reales):
- Los bloques 6, 10, 22, 23, 27 y 28 dejan de citar `cuestionarios_respuestas`: no existe hoja narrativa que los
  alimente. Su fuente son los datapoints de sus solicitudes, resueltos leyendo las evidencias documentales
  (§3.2 b bis). Anexo A corregido.

**Cambios respecto a 0.1** (tras revisión contra el código):
- El Perfil del emisor tiene tabla propia por tenant; `cuestionarios_respuestas` no sirve (CHECK de hojas, una respuesta por pregunta, cascada al reporte).
- Bloques 4, 5 y 7 pasan a Plantilla + Perfil: sus párrafos NIIF no existen en el catálogo de 91 datapoints. Bloque 10 usa S2 16(a)–(d). Bloque 35 corrige incisos.
- El mapeo bloque → datapoint es una tabla explícita de códigos exactos; los códigos del catálogo tienen espaciado irregular y no se buscan por igualdad de cadena.
- Caché de prompt, salida estructurada con esquema y streaming forman parte del diseño, no de la optimización.
- Aprobación bloqueada mientras queden pendientes.
- Incorporadas las cinco decisiones de negocio (§8): perfil capturado por cliente y por IRStrat; severidad configurable por tenant; aprobación por cualquiera de los dos; sin tope de presupuesto por documento; segundo año de adopción planeado desde ahora.
- Los 40 bloques resultan de expandir los ~35 apartados de CADU (dos bloques se separan en tabla + prosa; se añaden 29(f)–(g) que CADU omite).

---

## 1. Qué entrega la Fase A

| Entrega | Incluido | Fuera de Fase A |
|---|---|---|
| Botón "Excel de taxonomía" (renombrado) | Sí | — |
| Menú "Taxonomía S1 / S2" (renombrado) | Sí | — |
| Botón "Suplemento S1 y S2" | Sí | — |
| Verificación de completitud antes de generar (semáforo por bloque) | Sí | — |
| Generación del contenido por bloques con la API de Claude | Sí | — |
| Trazabilidad: cada bloque guarda de qué solicitudes, capturas y registros salió | Sí | — |
| Revisión y edición por bloque, regeneración individual, aprobación | Sí | — |
| Exportación a Word (.docx) con estilos, tablas y anexo de trazabilidad | Sí | — |
| Versión en inglés (traducción del texto aprobado, con glosario) | Sí | — |
| Registro de quién generó, cuándo, con qué datos y a qué costo | Sí | — |
| Estructura para primer año de adopción **y** años subsecuentes (§3.1) | Sí (estructura); año 2 se prueba en A9 | — |
| PDF con diseño (plantilla con logo, paleta y fotos del tenant) | — | Fase B |
| Editables InDesign / otros | — | Fase B+ |

**Estado de los tenants (6 de octubre de 2026).** **A la fecha no hay clientes en producción.** Staging tiene 20
tenants:
- los mockups de prospecto, con `es_demo = true`;
- Empresa Demo, el demo interno;
- Grupo Carso (`gcarso`), un **tenant de prueba con datos reales**. No es cliente: no hay contrato ni usuarios de la
  emisora operando.

Sus banderas se quedan apagadas igual (vitrina, generador y lectura de evidencias, §10 «v33»), **por los datos**: son
reales, y no se mandan a la API ni se exponen en la vitrina sin un contrato que lo cubra. Lo que este documento llama
«emisora real» o `es_demo = false` es hoy solo Carso.
| Infografías generadas | — | Fase B (gráficas desde datos sí; ilustración no) |
| Menús GRI y SASB, Informe Anual GRI/SASB | — | Fase C |

Regla no negociable del generador: **cero dato inventado**. Donde falte información, el texto dice
`[Pendiente: <solicitud o campo>]`. Nunca prosa plausible. Un documento con pendientes no se puede aprobar.

---

## 2. Lo que el documento de CADU revela sobre las fuentes

De los ~35 apartados del suplemento de CADU (40 bloques tras expandir):

- **≈ 50 %** sale de datos que TRACELINE ya recaba (datapoints, capturas, registros de clima, objetivos, cuestionarios).
- **≈ 15 %** sale de datos que TRACELINE recaba pero le falta un campo (§5: severidad de riesgos).
- **≈ 35 %** es información institucional o de configuración que hoy no existe en la plataforma: carta de la Dirección, historia, modelo de negocio y cadena de valor, organigrama, proceso de materialidad, alivios adoptados, horizontes temporales, datos de la entidad que informa.

Ese 35 % se resuelve con el **Perfil del emisor** (§4). Sin él, el generador marca pendiente. No redacta.

---

## 3. Los bloques

Tipos de generación:

- **D→T** (datos a texto): Claude redacta a partir de datos estructurados. Solo puede usar lo que recibe.
- **T→E** (texto institucional a edición): el emisor escribe, Claude corrige estilo y terminología y traduce. No agrega hechos.
- **Tabla**: se arma directo desde datos, sin IA. Claude solo redacta la frase introductoria.
- **Plantilla**: texto fijo con variables (entidad, ejercicio, alivios), sin IA.

Los códigos de la columna "Datapoints" se listan **tal como están en `datapoints_taxonomia.codigo`** en un archivo
de mapeo (`lib/suplemento/bloques.ts`), uno por uno. La columna aquí es indicativa; el mapeo definitivo se
construye en A2 cruzando contra los 91 códigos reales y se anexa a esta especificación.

### Sección I · Introducción

| # | Bloque | Fuente en TRACELINE | Tipo | Si falta |
|---|---|---|---|---|
| 1 | Carta de la Dirección | Perfil: texto, firmante, cargo | T→E | Bloque omitido con aviso |
| 2 | Presentación del informe (adopción, CNBV) | `reportes.ejercicio`, tenant, `reportes.anio_adopcion` | Plantilla | — |
| 3 | Bases de preparación: marco y alivios transitorios | `reportes.alivios` (E4, E5, C3, C4, C5) | Plantilla condicional | Pendiente |
| 4 | Entidad que informa, periodo y conectividad | Perfil: denominación, entidad que informa, perímetro; `reportes.ejercicio`; `solicitudes.nota_alcance` | Plantilla + T→E | Pendiente |
| 5 | Conexiones y referencias cruzadas | Texto fijo | Plantilla | — |
| 6 | Juicios, supuestos e incertidumbres (tabla) | Datapoint S1 74; `capturas_valor.justificacion` | D→T + Tabla | Fila pendiente |
| 7 | Materialidad: contexto y proceso | Perfil: texto del proceso de materialidad | T→E | Pendiente |
| 8 | Horizontes temporales (tabla) | Perfil: 3 horizontes con definición y justificación | Tabla | Pendiente |
| 9 | Evaluación y priorización de riesgos | `registros_clima` con **severidad** (§5) y matriz del tenant | D→T + Tabla | Sin severidad: solo conteo por tipo |
| 10 | Resumen de efectos financieros actuales y previstos | Datapoints S2 16(a)–(d) y 21(a); capturas; cuestionario | D→T | Pendiente |
| 11 | Nuestra historia (línea de tiempo) | Perfil: hitos corporativos | Tabla + T→E | Bloque omitido |
| 12 | Modelo de negocio y cadena de valor | Perfil: texto + etapas | T→E | Bloque omitido |
| 13 | Efectos sobre el modelo de negocio y la cadena de valor | Datapoints S2 13; `registros_clima` | D→T | Pendiente |

### Sección II · Gobernanza

| # | Bloque | Fuente | Tipo | Si falta |
|---|---|---|---|---|
| 14 | Introducción a la sección | Texto fijo | Plantilla | — |
| 15 | Roles y responsabilidades del órgano de gobierno | Datapoints S2 6(a)(i)–(ii) | D→T | Pendiente |
| 16 | Supervisión de la estrategia, objetivos y remuneración | Datapoints S2 6(a)(iii)–(v) | D→T | Pendiente |
| 17 | Papel de la gerencia y controles | Datapoints S2 6(b) | D→T | Pendiente |
| 18 | Estructura de gobierno corporativo + organigrama | Perfil: texto + imagen | T→E + imagen | Bloque sin imagen |

### Sección III · Nuestra estrategia

| # | Bloque | Fuente | Tipo | Si falta |
|---|---|---|---|---|
| 19 | Trayectoria en sostenibilidad y clima (hitos) | Perfil: hitos de sostenibilidad | Tabla + T→E | Bloque omitido |
| 20 | Contexto estratégico | Reutiliza #8 y #13 | D→T | — |
| 21 | Riesgos climáticos prioritarios (tabla + profundización) | `registros_clima` tipo riesgo: descripción, horizontes, **severidad**; datapoints S2 10(a)–(d) | D→T + Tabla | Pendiente por registro |
| 22 | Cambios en modelo de negocio y asignación de recursos | Datapoints S2 14(a)(i)–(ii); cuestionario | D→T | Pendiente |
| 23 | Esfuerzos directos e indirectos de reducción y adaptación | Datapoints S2 14(a)(iii); cuestionario | D→T | Pendiente |
| 24 | Oportunidades y cómo prevé alcanzar objetivos | `registros_clima` tipo oportunidad; `objetivos` | D→T | Pendiente |
| 25 | Recursos asignados y progreso de planes | Datapoints S2 14(a)(iv)–(v) | D→T | Pendiente |
| 26 | Resiliencia de la estrategia y análisis de escenarios | `cuestionarios_respuestas` hojas S2 22(b)(i) y (ii) | D→T | Pendiente por pregunta |

### Sección IV · Riesgos

| # | Bloque | Fuente | Tipo | Si falta |
|---|---|---|---|---|
| 27 | Gestión y mitigación de riesgos y oportunidades | Datapoints S2 25(a)–(c) | D→T | Pendiente |
| 28 | Plan de transición | Datapoints S2 14(a)(iv); cuestionario | D→T | Pendiente |

### Sección V · Métricas y objetivos

| # | Bloque | Fuente | Tipo | Si falta |
|---|---|---|---|---|
| 29 | Emisiones GEI Alcance 1 y 2 (+ Alcance 3 según régimen) | `capturas_valor` rubros GEI; `reportes.alivios` (C4) | Tabla + D→T | Celda pendiente |
| 30 | Método de medición, datos de entrada y C5 | Datapoints S2 29(a)(ii)–(iii) | D→T | Pendiente |
| 31 | Razones del enfoque y desagregación | Datapoint S2 29(a)(iv) | D→T | Pendiente |
| 32 | Alcance 2 por ubicación e instrumentos contractuales | Datapoint S2 29(a)(v) | D→T | Pendiente |
| 33 | Emisiones financiadas | Datapoint S2 29(a)(vi) | D→T / N-A | Pendiente |
| 34 | Riesgos de transición: concentración, exposición y capital | Datapoints S2 29(b); `registros_clima_valores` | Tabla + D→T | Fila pendiente |
| 35 | Riesgos físicos: exposición y gráfica | Datapoints S2 29(c) incisos existentes en catálogo; `registros_clima_valores` | Tabla + gráfica + D→T | Fila pendiente |
| 36 | Oportunidades: alineación y capital | Datapoints S2 29(d)–(e); `registros_clima_valores` | Tabla + D→T | Fila pendiente |
| 37 | Precio interno del carbono y remuneración vinculada | Datapoints S2 29(f)–(g) | D→T | Pendiente |
| 38 | Objetivos climáticos (ocho atributos por objetivo) | `objetivos` | Tabla | Pendiente por atributo |
| 39 | Enfoque para establecer y revisar objetivos; resultados | `objetivos_detalle` | Tabla + D→T | Pendiente |
| 40 | Objetivo de emisiones GEI | `objetivos_detalle`; cuestionario S2 36(e) | Tabla + D→T | Pendiente |

### 3.1 Régimen por ejercicio

Cada bloque tiene una variante por **régimen**, resuelto desde `reportes.anio_adopcion` y `reportes.alivios`:

| Régimen | Cuándo | Qué cambia |
|---|---|---|
| **Primer año** (CADU 2025) | ejercicio = año de adopción | Bloque 3 enumera alivios adoptados; sin comparativos (C3); Alcance 3 omitido si C4; método distinto a GHG Protocol si C5; solo clima si E5; S1 en lo pertinente |
| **Años subsecuentes** | ejercicio > año de adopción | Bloque 3 se reduce a marco regulatorio; bloques 29, 34–36, 38–40 incorporan columna comparativa (`anio_offset = 1`, ya soportado por el ensamblador); Alcance 3 obligatorio con categorías (bloque 29 se expande); si E5 ya no aplica, entran los datapoints S1 de sostenibilidad general (bloques 6, 7 y 10 se amplían) |

La Fase A implementa ambas variantes en el mapeo y la plantilla; la prueba de años subsecuentes (A9) usa un
segundo reporte del tenant demo con datos del ejercicio anterior. Los bloques S1 puros que no apliquen se marcan
"no aplicable en este ejercicio", no se omiten en silencio.

---

### 3.2 Adjuntos como insumo

Cada sección del Perfil del emisor (§4) admite archivos de respaldo: PDF, DOCX, XLSX, PNG y JPG. En A3 solo se
guardaban, descargaban y quitaban. **Desde el encargo suplemento-calidad (Paso 2) se leen** y el generador los
usa como contexto citado. Lo que sigue es cómo se convierten en insumo, y bajo qué reglas.

**(a) Alimentan a los bloques T→E en A5.** Un bloque T→E parte de texto que el emisor ya escribió; el adjunto
es de dónde sale ese texto cuando no está en el formulario. Dos tratamientos, según el archivo:

- **Texto ya redactado** (una carta, una descripción del modelo de negocio en un DOCX): se **normaliza y se
  traduce, sin resumir**. El emisor escribió lo que quería decir; acortarlo es editorializar sobre un texto
  que va firmado.
- **Documentos largos** (una política de riesgos de 40 páginas, un acta): se **derivan** con **cita de adjunto
  y página**. La cita no es cortesía: es lo que permite que un revisor abra el archivo y compruebe la frase.

En los dos casos rige la regla del generador: **nada que no esté en el archivo**. Un adjunto no autoriza a
inferir; si el dato no está, el bloque lleva su `[Pendiente: …]` como si no hubiera adjunto.

**Lo construido (Paso 2 de suplemento-calidad).**

- **Lectura.** `perfil_emisor_adjuntos_contenido`, tabla hermana de `evidencias_contenido`: una fila por
  adjunto, creada `pendiente` por trigger al insertarlo, leída por la MISMA cola y la MISMA extracción
  (`lib/evidencias/cola.ts`, bucket `documentos`). Bandera y tope son los de la lectura de evidencias
  (`lectura_evidencias_activa`, `lecturas_mes_max`; un adjunto leído cuenta como una lectura). Límite de 60
  páginas por documento, avisado en el Perfil («Se leyeron las primeras 60 páginas de 80»). RLS: staff y el
  administrador del cliente de su emisora leen; nadie escribe con sesión; barrera del auditor.
- **Selección previa.** Cada documento se corta en unidades citables (página de PDF, tramo de párrafos de Word
  que abre en cada título, hoja, imagen) y se ordenan por parecido de términos con lo que el bloque cubre (su
  título, su frontera, sus requisitos y sus campos del Perfil). Entran las mejores hasta 14 000 caracteres por
  bloque y 8 000 por documento; la mejor unidad de cada documento de una sección propia del bloque entra
  siempre. Sin llamada al modelo.
- **Qué bloques.** Los de las secciones del Perfil de sus campos, y además: gobernanza (II) ve «gobierno»;
  estrategia (III) ve «gobierno», «matriz», «horizontes», «modelo» y «trayectoria»; gestión de riesgos (IV) ve
  «gobierno» y «matriz».
- **Cita.** Ids `adj:<adjunto>:p<N>` (página), `:par<A>-<B>` (párrafos), `:tab<N>`, `:h<N>`, `:img`, con su
  detalle legible; van en `fuentes_usadas` y la vista de revisión los enlaza al Perfil.
- **Ninguna cifra sale de un adjunto** (regla 10 del prompt). El validador no los cuenta como respaldo: igual
  que el contenido crudo de una evidencia, el texto lo subió la emisora pero nadie confirmó sus números. Una
  cifra que solo está en un adjunto se rechaza; el modelo la deja en notas para el revisor.
- **`pendiente_adjunto`** queda solo para el bloque cuyos campos están vacíos y cuyos documentos todavía no se
  leen (en cola) o no se pudieron leer; con un documento leído, el bloque se redacta desde él.
- **Texto del emisor sin reescribir (Paso 3).** En un bloque EDITORIAL, la pantalla del generador ofrece «usar
  el texto de este archivo sin reescribir» con los adjuntos de las secciones del propio bloque que estén leídos
  como PDF o Word, sin recortar y con menos de 20 000 caracteres. El documento guarda la elección
  (`documentos_generados.textos_literales`) y la ruta la valida contra la emisora. El bloque lleva el texto
  literal, sin modelo ni validadores y con costo 0, citado al archivo (por página en un PDF). Queda marcado
  `texto_del_emisor`: la revisión lo muestra como «Texto del emisor», una regeneración lo vuelve a copiar y la
  pasada de coherencia (§6) no propone cambiarlo, solo avisa si choca con el resto. Lo único que se toca es la
  forma: en un Word, los títulos van como título y las tablas como tabla; en un PDF se rehacen los párrafos
  que el ancho de página cortó en líneas. Ninguna palabra cambia. La traducción de §3.2 (a) sigue fuera.

**(b) Paso nuevo A10 — pre-carga asistida.** Después de A8. Los emisores llegan con documentos de análisis de
riesgos y estudios de materialidad cuya estructura **varía por consultor**: cada despacho usa su plantilla, sus
nombres de columna y su escala. Transcribirlos a mano es el trabajo que hoy hace que estos campos se queden
vacíos.

A10 extrae de esos documentos hacia un **esquema fijo** — `nombre`, `tipo`, `horizonte`, `probabilidad`,
`impacto`, `descripcion` — y devuelve, por cada campo, la **página de origen** y un **nivel de confianza**. Con
eso propone registros de clima y campos del Perfil, y **no inserta nada**: el resultado se revisa **fila por
fila** y se acepta o se descarta una a una. La revisión humana no es una salvaguarda opcional del paso; es el
paso.

**(b bis) La misma tubería sirve para las evidencias de las solicitudes cualitativas.** Una solicitud
cualitativa no entrega una cifra: entrega un documento —una política, un acta, un procedimiento— y su requisito
NIIF se resuelve **leyendo esa evidencia**, no consultando una tabla. Por eso los bloques 6, 10, 22, 23, 27 y 28
**no citan `cuestionarios_respuestas`**: no hay hoja narrativa que los alimente, y su fuente son los datapoints
que sus solicitudes cubren. El generador abre esas evidencias con el mismo tratamiento de (a) —texto redactado
se normaliza sin resumir; documento largo se deriva con cita de archivo y página— y bajo la misma regla: nada
que no esté en el archivo. Las únicas hojas de cuestionario que existen son las tres de la plantilla oficial
(`S2 22(b)(i)`, `S2 22(b)(ii)`, `S2 36(e)`), y alimentan solo a los bloques 26 y 40.

**(c) Requisito técnico.** La extracción necesita texto:

- **DOCX y XLSX se convierten a texto en el servidor.** No hay forma de mandarlos al modelo tal cual.
- **PDF se manda nativo**, que conserva la paginación — y sin paginación no hay cita de página, que es el
  requisito de (a) y de (b).
- **Caché obligatorio en la porción del archivo.** Un estudio de materialidad son decenas de miles de tokens y
  se consulta varias veces: una por bloque que lo cite, más cada reintento de la revisión fila por fila. Sin
  caché, el mismo documento se paga entero cada vez.

**(d) Construido para las evidencias de las solicitudes** (encargo de captura sugerida, octubre de 2026; detalle
en §3.3). El archivo se lee **una sola vez por versión** y su contenido se guarda (`evidencias_contenido`); la
sugerencia y el generador lo reutilizan. Dos diferencias con (c), decididas en el encargo:

- **El PDF con texto se extrae en el servidor** (pdf.js), con su número de página, sin costo. Solo las páginas
  sin texto, es decir, los escaneados, y las imágenes van al modelo con visión. La paginación se conserva igual.
- **Sin caché.** Lo que se manda al modelo es el contenido ya extraído y recortado (hasta 8 000 caracteres por
  evidencia y 30 000 por bloque), no el archivo; la sugerencia cuesta del orden de $0.007 y no lo amerita.
- **Los adjuntos del Perfil (a) se leen desde el Paso 2 de suplemento-calidad (arriba); la pre-carga A10 (b)
  sigue sin construir.**

---

### 3.3 Captura sugerida

Encargo `docs/encargos/2026-10-04-captura-sugerida.md` (Pasos 0 a 6, con su registro en §7). Capturar deja de ser
teclear y pasa a ser confirmar, y **ninguna cifra llega al Excel ni al informe sin que una persona la confirme**.

**Lectura.** Al registrar una evidencia (portal o panel), un trigger encola su lectura y la cola la procesa en
segundo plano; `/api/evidencias/procesar` (cron) recoge lo pendiente.
- **Formatos.** Excel y CSV: celdas con hoja y referencia. PDF: texto por página; las páginas escaneadas se leen
  con visión. Word: párrafos y tablas numerados. Imágenes (HEIC convertido): visión.
- **No soportados.** `.xls` y `.doc` quedan «no soportado», con el mensaje de guardarlos como `.xlsx` o `.docx`.
- **Límites.** 25 MB por archivo y 60 páginas (se avisa si se recorta).
- **Bandera y tope por emisora.**
  - `tenants.lectura_evidencias_activa`: apagada en clientes reales hasta que su contrato de encargado nombre a
    Anthropic. La mueve el administrador de IRStrat en `/admin/clientes`, con confirmación y bitácora.
  - `tenants.lecturas_mes_max` (500): tope de lecturas al mes. Una sugerencia va incluida en su lectura;
    regenerarla por `/api/evidencias/sugerir` cuenta como una lectura.

**Subida.** El archivo va directo a storage con URL firmada; la server action solo registra la fila después de
verificar la ruta y el tamaño. El bucket rechaza más de 25 MB aunque la firma sea válida. El `bodySizeLimit` de
26 MB (v32) se queda como red.

**Sugerencia** (`sugerencias_captura`). Se genera sobre la evidencia más reciente de la solicitud, con Sonnet 5.5
y salida estructurada.
- **Numérica.** Propone la cifra, la unidad y el periodo, con hasta tres candidatos alternos y la conversión
  cuando la solicitud espera otra unidad; el factor sale de una tabla propia, no del modelo. Fable 5.1 da segunda
  opinión cuando la confianza es baja.
- **De texto.** Propone un extracto literal de hasta 150 palabras en uno o varios fragmentos, más una línea de qué
  cubre y qué no del requisito según sus códigos de la taxonomía.
- **La fuente se verifica en código.** La celda, página, párrafo o tabla citada tiene que existir; la cita tiene
  que estar ahí literalmente y su número tiene que ser el valor. Lo que no pasa se descarta.
- **Estados.**
  - `sugerida` y `sin_hallazgo` se muestran. `sin_hallazgo` dice «No se encontró la cifra en esta evidencia» o
    «Esta evidencia no cubre el requisito», con la línea de qué falta.
  - `fallida` es un error técnico y no se muestra.
  - Una versión nueva de la evidencia deja la sugerencia `obsoleta`; lo ya decidido se conserva.
- **Resultado sobre el conjunto de prueba.** 21 de 21 cifras con su fuente correcta y 6 de 6 extractos.

**Decisión** (`fn_decidir_sugerencia`, una transacción). Confirmar, corregir o rechazar.
- **Qué queda.** Una cifra aceptada crea la captura como una manual, con `origen = 'sugerida'` y su
  `sugerencia_id`. Un extracto aceptado se queda en la sugerencia; el Excel solo recibe números. La bitácora
  registra `sugerencia_confirmada`, `_corregida` y `_rechazada`, y `sugerencia_generada` sin usuario.
- **Quién decide: quien hoy puede capturar.** Responsable y jefe de su área, coordinador y administrador del
  cliente; el staff solo con «carga por IRStrat». El auditor ve las sugerencias y la base le niega decidir.
- **Dónde se ve.** En el detalle de la solicitud, bajo la evidencia vigente. La matriz y el tablero del portal
  marcan «Sugerencia por decidir» y cuentan por área, nunca para el auditor.

**Generador.** Cada solicitud del bloque lleva su `documento_de_respaldo`: el contenido extraído, con un id
citable por página, párrafo, tabla u hoja (`evi:<evidencia>:p2`, `:par3`…), y el `texto_confirmado` si lo hay.
- **Contexto, no fuente de cifras.** El respaldo de cada cifra confirmada que nació de una sugerencia (archivo y
  hoja con celda, página, o tabla con fila y columna) se agrega a `fuentes_usadas` por código.
- **Validador de cifras** (`lib/suplemento/cifras.ts`). Rechaza toda cifra del texto que no esté en los datos
  confirmados: capturas confirmadas, tabla, extractos confirmados y demás datos entregados. El contenido crudo de
  las evidencias no cuenta. El modelo recibe un reproche y tiene un reintento; si insiste, el bloque queda en
  error `cifras_sin_respaldo`.
- Versión de prompt `a5b-v3-2026-10-04`.

**Costos medidos** (precios verificados el 4 de octubre de 2026):

| Concepto | Costo |
|---|---|
| Lectura de Excel, Word o PDF con texto | $0 |
| Lectura de un PDF escaneado | ~$0.0065 |
| Lectura de una imagen | ~$0.0047 |
| Sugerencia numérica (Sonnet) | ~$0.0067 |
| Sugerencia numérica con segunda opinión (Fable) | ~$0.065; 3 de 36 en las pruebas |
| Sugerencia de texto | ~$0.0068 |

**Estimación por emisora con 37 solicitudes** (las del demo: 26 cuantitativas y 11 de texto), una evidencia cada
una:

| Caso | Supuesto | Total |
|---|---|---|
| Típico | 15 % de escaneados, 5 % de imágenes, una de cada doce con segunda opinión | ~$0.40 por ronda; ~$0.60 con nuevas versiones y regeneraciones |
| Peor | todo escaneado y todo con segunda opinión | ~$2.30 |

Al generador, el documento de respaldo le agrega hasta unos 8 000 tokens de entrada en cada bloque que tenga
evidencias: del orden de $0.5 a $2 más por corrida completa. Se mide en la próxima.

## 4. Perfil del emisor (nuevo)

Se captura una vez por emisora y persiste entre ejercicios. Lo que cambia por ejercicio vive en `reportes`.

**Tabla `perfil_emisor`** (1:1 con `tenants`):

| Campo | Tipo | Alimenta |
|---|---|---|
| denominacion_formal, nombre_corto, forma_de_referencia ("la Compañía", "la Emisora", "el Grupo", …) | text | todos |
| entidad_que_informa, perimetro (texto) | text | 4 |
| carta_texto, carta_firmante, carta_cargo | text | 1 |
| proceso_materialidad | text | 7 |
| horizontes | jsonb: [{plazo, definicion, justificacion}] × 3 | 8, 20 |
| hitos_corporativos | jsonb: [{anio, texto}] | 11 |
| hitos_sostenibilidad | jsonb: [{anio, texto}] | 19 |
| modelo_negocio | text | 12 |
| cadena_valor | jsonb: [{etapa, descripcion}] | 12 |
| gobierno_texto | text | 18 |
| organigrama_path | text (ruta en bucket `documentos`) | 18 |
| matriz_riesgos | jsonb: {escala_max, niveles: [{nombre, min, max}]} | 9, 21 |
| actualizado_por, actualizado_en | uuid, timestamptz | auditoría |

**Columnas nuevas en `reportes`**: `anio_adopcion` (int), `alivios` (jsonb: {E4, E5, C3, C4, C5} booleanos).

**Adjuntos por sección** (`perfil_emisor_adjuntos`): cada una de las nueve secciones admite uno o más archivos
(PDF, DOCX, XLSX, PNG, JPG, hasta 20 MB) en `documentos/{tenant_id}/perfil/{seccion}/`. Cada archivo muestra
el estado de su lectura: «Leído» (con el aviso de páginas si se recortó), «En lectura» o «No se pudo leer». Su uso
como insumo es §3.2.

**Quién captura**: el admin del cliente desde el portal y el staff de IRStrat desde el panel interno, sobre el
mismo formulario. Cada guardado registra quién y cuándo. Las listas (hitos, cadena de valor) se editan como
filas, no como JSON.

---

## 5. Cambios aditivos al esquema

| Cambio | Motivo | Migración |
|---|---|---|
| `registros_clima.probabilidad`, `.impacto`, `.severidad` (numéricos, nullable) y `.nivel` (text) | La priorización de CADU es probabilidad × impacto en escala 0–25 con cuatro niveles. La matriz varía por cliente, así que se guardan los tres números y el nivel se calcula contra `perfil_emisor.matriz_riesgos`; si el cliente solo entrega el puntaje, probabilidad e impacto quedan nulos | ADD COLUMN |
| `reportes.anio_adopcion`, `reportes.alivios` | Régimen por ejercicio (§3.1) | ADD COLUMN |
| Tabla `perfil_emisor` | §4 | CREATE TABLE + RLS por tenant |
| Tabla `documentos_generados` | Versiones, estado, idioma, auditoría, costo total | CREATE TABLE + RLS |
| Tabla `documentos_bloques` | Un renglón por bloque, versión e idioma: texto, estado, `fuentes` (ids), pendientes, tokens, costo, modelo, `prompt_version`, editado_por | CREATE TABLE + RLS |
| `documentos_bloques.tokens_entrada_cache_escritura`, `.tokens_entrada_cache_lectura`, `.duracion_ms` | Un solo `tokens_entrada` no permite reconstruir el costo: escritura de caché, lectura y entrada sin cachear se cobran a precios distintos. `duracion_ms` es lo que decide si un bloque cabe en los 30 s del router | ADD COLUMN (`20261005120800`) |
| `documentos_bloques.estado` amplía su CHECK a `('borrador','generando','error','en_revision','aprobado')` | La orquestación asíncrona necesita `generando`; un fallo guardado como `borrador` sin texto es indistinguible de un bloque que nadie generó | DROP + ADD CONSTRAINT (`20261005120900`) |
| Bucket `documentos` (privado) | Word y organigrama, ruta `{tenant_id}/…` | Storage + políticas |
| `tenants.generaciones_mes_max` (int, default 10) | Salvaguarda contra uso accidental o abusivo del botón; no es tope de presupuesto | ADD COLUMN |
| `documentos_bloques.estado` suma `'no_aplica'` y `'pendiente_adjunto'` | Un bloque que el régimen excluye y otro que espera un adjunto no son errores ni borradores vacíos: sin estado propio, el revisor los perseguía como fallos | DROP + ADD CONSTRAINT (`20261005121300`) |
| `documentos_bloques.estado` suma `'en_cola'`, y `documentos_bloques.reclamado_en` (timestamptz, nullable) | Insertar los 40 bloques como `generando` hacía que todos los POST recibieran 409 y que los últimos de la cola vencieran esperando turno. `en_cola` dice que nadie lo ha tomado; `reclamado_en` es desde cuándo corre el vencimiento y lo que hace atómico el reclamo | DROP + ADD CONSTRAINT + ADD COLUMN (`20261005121400`) |
| `documentos_bloques.intentos` (smallint, default 0) | Cuenta los cortes por tiempo de la tanda actual. Sin memoria del intento, un bloque que siempre excede la ventana se reencola para siempre; al segundo corte pasa a `error` | ADD COLUMN (`20261005121500`) |
| `registros_clima.concentracion`, `.impactos_potenciales`, `.respuesta` (text, nullable) | El bloque 21 solo podía producir la tabla resumen: le faltaba con qué escribir el párrafo por riesgo de CADU pp. 23–24 —dónde se concentra la exposición, qué efectos concretos se prevén y qué está haciendo la emisora al respecto—. Se capturan en `/admin/registros` | ADD COLUMN (`20261005121600`) |

| Tabla `evidencias_contenido`, enum `estado_lectura`, `tenants.lectura_evidencias_activa` y `.lecturas_mes_max`, trigger de encolado | Captura sugerida (§3.3): el contenido de cada versión de evidencia, leído una vez | CREATE TABLE + ADD COLUMN (`20261005121800`) |
| Tabla `sugerencias_captura`, enum `estado_sugerencia` | Sugerencias y sus decisiones | CREATE TABLE (`20261005121900`) |
| `sugerencias_captura.regenerada` | La regeneración cuenta contra el tope | ADD COLUMN (`20261005122000`) |
| Valor `sin_hallazgo` de `estado_sugerencia` | Estado visible para «no encontrada» y «no cubre» | ALTER TYPE ADD VALUE (`20261005122100`) |
| `fn_decidir_sugerencia`, `fn_puede_decidir_sugerencia`, `capturas_valor.origen` y `.sugerencia_id`, `sugerencias_captura.extracto_final` | La decisión en una transacción y el origen de la captura | ADD COLUMN + funciones (`20261005122200`, corregida en `20261005122500`) |
| Límite de 25 MB en el bucket `evidencias` | La subida directa ya no pasa por la server action | UPDATE de la configuración del bucket (`20261005122300`), más restrictivo |
| Trigger `trg_evidencia_obsoleta_sugerencias` | La versión nueva deja obsoleta la sugerencia en el mismo INSERT | Trigger nuevo (`20261005122400`) |
| `tenants.generador_activo` (boolean, default false; encendido en `es_demo`) y unidad de `tenants.generaciones_mes_max` | Bandera del generador por emisora (sus datos van a la API de Anthropic) y tope de corridas completas por mes, aplicados por las rutas de `/api/suplemento` | ADD COLUMN + comentario (`20261005122600`) |
| `tenants.vitrina_habilitada = false` donde `es_demo = false` | La regla «Grupo Carso: vitrina apagada» se verifica por consulta | Migración de datos (`20261005122700`) |
| Repunte de enlaces de «Riesgos físicos climáticos en instalaciones» de 29(b) a 29(c) | Era la sección 5 de la corrección del catálogo; toca datos de clientes y se aplica en staging solo con aprobación explícita | Migración de datos (`20261005130000`) |
| `perfiles_usuario.recibe_resumen_diario` (boolean, default true) y `fn_set_resumen_diario(bool)` | Interruptor del resumen diario por usuario; la función toca solo la fila propia y rechaza al auditor | ADD COLUMN con default y función SECURITY DEFINER (`20261006120000`) |
| `documentos_generados.editoriales_incluidos` (text[], NULL = documento anterior con los 40) y estado `no_seleccionado` en `documentos_bloques` | Selección de bloques editoriales por documento (encargo suplemento-calidad) | ADD COLUMN nullable y CHECK sustituido por uno más amplio (`20261006140000`) |
| `libros_hechos.estado` + `reutilizado` (CHECK sustituido por uno más amplio) y `.reutiliza_libro` | Corrida del libro que reutiliza uno con la misma huella (Paso 5) | CHECK ampliado y ADD COLUMN nullable (`20261007130000`) |
| `documentos_bloques.cobertura` (jsonb) y `.libro_id` | Cobertura por subrequisito y libro de origen de cada bloque (Paso 5.3) | ADD COLUMN nullable (`20261007140000`) |
| `libros_hechos` (una corrida por reporte: estado, huella, tokens, costo, resumen) y `hechos` (enunciado, clave, tipo, valor, rango de fuente, fuente, extracto, verificación, bloque dueño, referencias, contradicción) | Libro de hechos previo a la generación (encargo suplemento-calidad, Paso 5) | CREATE TABLE ×2 con RLS y barrera (`20261007120000`) |
| `documentos_bloques_versiones` (solo altas, por trigger), `documentos_bloques.origen_texto` y `.restaurada_de`, `documentos_generados.versiones_aprobadas` (jsonb) | Historial de versiones por bloque, restauración y versiones aprobadas (encargo suplemento-calidad, Paso 4; A6) | CREATE TABLE con RLS y barrera, triggers nuevos, ADD COLUMN nullable, relleno de la versión 1 (`20261006170000`) |
| `documentos_generados.textos_literales` (jsonb, NULL = ninguno) y `documentos_bloques.texto_del_emisor` (boolean, default false) | Texto del emisor sin reescribir en bloques editoriales (encargo suplemento-calidad, Paso 3) | ADD COLUMN nullable y con default (`20261006160000`) |
| `observaciones_coherencia` (una fila por pasada: estado, observaciones, descartadas, tokens y costo), con índice único parcial de una pasada en curso por documento | Pasada de coherencia del documento (encargo suplemento-calidad, Paso 3) | CREATE TABLE con RLS y barrera (`20261006160100`) |
| `perfil_emisor_adjuntos_contenido` (una fila por adjunto: estado de lectura, contenido extraído, páginas, costo) con trigger de encolado y relleno de los adjuntos existentes | Lectura de los adjuntos del Perfil para el generador (encargo suplemento-calidad, Paso 2) | CREATE TABLE con RLS, trigger nuevo y barrera (`20261006150000`) |
| Tabla `correos_retenidos` | Avisos inmediatos que pasan el tope de 20 por emisora y hora; el job de 10 minutos los manda agrupados | CREATE TABLE con RLS (lectura solo staff, sin escritura con sesión) y barrera: 90 políticas (`20261006130000`) |
| `reportes.anio_adopcion = ejercicio` en los reportes de demostración sin año declarado | La columna nace vacía y sin ella el régimen es «indeterminado»: el generador responde 422. Los clientes reales declaran su año | Migración de datos (`20261005130100`) |

Todas aditivas, salvo el ajuste del bucket, que solo restringe. Los números de migración son los de la renumeración del 5 de octubre de 2026
(`20261005120000 + n minutos`, §10, «Antes del merge a producción»); se aplican en staging con v33. Nada de lo que hoy usan staging ni
los 16 tenants cambia de forma.

---

## 6. Arquitectura

**Ensamblado de datos.** El export a Excel (`export-taxonomia/route.ts`, 967 líneas) mezcla dos cosas: la
resolución rubro → valor por reporte con tres causas de faltante, que es reutilizable, y el layout posicional
de las cuatro hojas de registros de clima, que es específico del Excel. La primera se extrae a
`lib/reporte/ensamblar.ts`; la segunda se queda en el route. Excel, Suplemento y (Fase B) PDF consumen el
mismo ensamblador. Prueba de A1: el Excel generado antes y después es idéntico **celda por celda** (valores y
notas) contra el arnés `verify:export` existente (104 asserts); no byte a byte, porque el paquete XLSX lleva
marcas de tiempo.

**Mapeo bloque → datapoints.** `lib/suplemento/bloques.ts`: por bloque, lista de códigos exactos del catálogo,
tablas y campos que lo alimentan, tipo, variante por régimen. Se valida en arranque que todo código listado
exista en `datapoints_taxonomia`; si no, el servidor lo reporta.

**Pasada de coherencia (encargo suplemento-calidad, Paso 3).** Al terminar de generar el documento, la
pantalla (y `generar-demo.mjs`) dispara `POST /api/suplemento/{documento}/coherencia`, que corre en `after()`
UNA llamada con el documento completo y salida `json_schema`. Busca terminología inconsistente o fuera de la
traducción oficial, repeticiones entre bloques, referencias cruzadas que no se sostienen, frases que anuncian
lo que termina en pendiente y contradicciones entre bloques. Cada observación cita un fragmento literal del
bloque al que apunta; el código lo comprueba y descarta la que no lo cumpla. Se guarda en
`observaciones_coherencia` con su costo, una pasada en curso por documento. La revisión la muestra como lista,
y el staff puede volver a correrla. No edita ningún bloque. Modelo del generador con esfuerzo `medium`
(`COHERENCIA_ESFUERZO` lo cambia); en el demo cuesta ~$1.3 y tarda ~3.5 min.

**Libro de hechos (Paso 5).** Antes de generar, un libro por reporte con los hechos atómicos de sus fuentes
(`lib/suplemento/hechos/`, `POST /api/suplemento/{reporte}/hechos`). Las fuentes se reparten en tres rangos:
- **Validado:** capturas confirmadas, extractos confirmados y respuestas de cuestionarios. La descripción de una
  solicitud no es fuente: es la pregunta.
- **Perfil:** campos del Perfil, registros de clima y objetivos que declara la emisora.
- **Adjunto:** las partes de los adjuntos del Perfil que pasan la división por términos.

Cómo se arma:
- Lo estructurado entra sin modelo, con su valor como extracto.
- El texto lo atomiza Sonnet 5.5 en lotes en serie. Cada lote recibe las claves ya usadas, para que el mismo sujeto
  y atributo tengan la misma clave. Cada hecho trae enunciado, clave `sujeto.atributo`, tipo, valor, extracto
  literal, bloque dueño y hasta tres bloques que lo refieren.
- **Verificación por código:** el extracto tiene que estar en su fuente, salvo mayúsculas, espacios, comillas,
  guiones y cortes de línea; una cifra tiene que estar en su extracto; el dueño tiene que existir. Lo que no pasa
  se guarda descartado, con su motivo.
- **Contradicciones:** las cifras distintas para la misma clave se marcan por código; lo demás lo juzga una llamada
  por todos los grupos. El libro nunca elige: los hechos quedan «en conflicto» con su explicación.

Un libro con la misma huella de insumos se reutiliza: la corrida queda `reutilizado` y apunta al libro que vale. Lo
leen staff y el administrador del cliente; el auditor no.

**Ajustes del libro v2:**
- **Extracción completa en lotes de 6 mil caracteres.** Con 14 mil, dos corridas sobre los mismos insumos daban 135 y
  98 hechos; con lotes chicos, 194 y 193.
- **Segunda pasada de contradicciones:** compara hechos del mismo bloque dueño aunque tengan clave distinta. Su
  veredicto es «contradicción» o «por conciliar»; esto último marca la misma función atribuida a dos órganos.
- **Fuera del libro, con su motivo:**
  - las capturas de solicitudes que ningún bloque usa («fuera del suplemento»);
  - las capturas que exime un alivio vigente («exentas por alivio», el Alcance 3 bajo C4).

**Generación desde el libro (Paso 5.3).** Si el reporte tiene libro, cada bloque recibe solo sus hechos:
- **Qué recibe:** sus hechos con id corto, rango, enunciado, extracto y fuente, y los que están en contradicción con
  su grupo. Lo que es de otros bloques le llega como referencia de una línea. No recibe evidencias crudas ni adjuntos
  completos.
- **Reglas propias del prompt (9 a 13, `hechos-v1-2026-10-07`):**
  - solo hechos;
  - jerarquía validado > perfil > adjunto: las cifras salen de hechos validados o del Perfil, o de la tabla;
  - contradicciones con marcador y nota, sin elegir;
  - referencias de una línea;
  - cobertura por subrequisito.
- **Cobertura:** la salida trae `cobertura` (cubierto, parcial, pendiente o asignado, con sus hechos). El código la
  valida (un requisito una vez, hechos entregados, asignado a un bloque que responde ese código, marcador si es
  pendiente) y reintenta con el error si falla.
- **Qué se guarda:** cada hecho citado, con su fuente original y su extracto; además `cobertura` y `libro_id`.
- **Revisión:** muestra la cobertura del bloque.

**Historial de versiones por bloque (Paso 4).** `documentos_bloques_versiones` guarda cada texto que tuvo un
bloque —generación, edición manual, texto literal del emisor y restauración— con texto, autor, fecha, fuentes,
pendientes y versión del prompt. Lo escribe un trigger sobre `documentos_bloques`, así que ningún camino se lo
salta; quien escribe marca el origen en `origen_texto`. Es de solo altas: sin escritura para usuarios y un
trigger que rechaza UPDATE y DELETE salvo el borrado en cascada del documento. La revisión muestra el historial
de cada bloque con «ver cambios» (diff por palabras contra la actual) y «restaurar». La restauración entra como
versión nueva y conserva la marca de edición si la versión restaurada la tenía. Lo leen staff y el
administrador del cliente; **el auditor no**: el suplemento sigue fuera de su alcance.

**Confirmación antes de pisar una edición humana (CLAUDE.md §5).** Regenerar un bloque cuyo texto lleva una
edición (`editado_en`) responde 428 sin `confirmarEdicion`. La pantalla avisa «se perderá la edición de X del
día Y; queda en el historial» antes de mandarla. Regenerar el documento entero sobre bloques editados responde
428 con la lista, sin tocar nada, hasta que se confirma. El 428 no se confunde con el 409 de «otro proceso lo
tomó».

**Versiones aprobadas y Word.** Al aprobar, `documentos_generados.versiones_aprobadas` fija la versión de cada
bloque, `{numero: {id, version}}`. El Word de un documento aprobado se arma con esas versiones, aunque la fila
cambiara después. Todo Word lleva propiedades personalizadas: documento, versión, estado, fecha de aprobación y
«versiones aprobadas» o «versiones de bloque» (`5:v4 18:v1 …`). Los bloques «T→E + imagen» (el 18) insertan la
imagen del Perfil (`organigrama_path`) después de su primer párrafo, centrada y con pie «Figura N. Estructura de
gobierno».

**Aislamiento.** El ensamblado corre en servidor con `service_role`; todas las consultas filtran por
`reporte_id` y se valida que el reporte pertenezca al tenant de la sesión antes de armar cualquier prompt.
Prueba obligatoria: generación simultánea con dos tenants y verificación de que ningún id cruza.

**Orquestación (medida en A4, no estimada).** Las cinco corridas del bloque 29 tardaron entre 20 y 59 segundos.
El router de Heroku corta a los 30, así que **esperar la generación dentro de la petición no es viable**. El flujo es:

1. `POST /api/suplemento/{documento}/bloque/{n}` reserva el bloque en estado **`generando`** y responde **202 de
   inmediato**, sin esperar al modelo.
2. La generación corre en `after()` —después de enviada la respuesta— y persiste el bloque al terminar.
3. El cliente consulta `GET` de la misma ruta **cada 2 s** hasta que el estado deje de ser `generando`.
4. Un bloque en `generando` **más de 3 minutos** lo pasa a `error` con motivo `tiempo excedido` la propia
   consulta, y queda reintentable: si el dyno se reinició a media generación, nadie más va a cerrarlo.

Una segunda petición sobre un bloque que ya se está generando responde 409: dos generaciones simultáneas del
mismo bloque se pisan y se pagan las dos. Si el navegador se cierra, lo generado queda.

**Cola explícita y reclamo atómico (A5a).** Los 40 bloques no se insertan en `generando` sino en **`en_cola`**,
con `reclamado_en` nulo. La diferencia no es cosmética: insertarlos como `generando` hacía que los cuarenta POST
del orquestador recibieran 409, que no se generara nada, y que a los tres minutos la consulta marcara «tiempo
excedido» a trece bloques que nadie había tocado. `en_cola` significa que nadie lo ha tomado; `reclamado_en` es
desde cuándo corre el vencimiento.

El reclamo es **un solo `UPDATE … RETURNING`**, no un lee-y-luego-escribe:

```sql
update documentos_bloques set estado='generando', reclamado_en=now()
 where documento_id=$1 and numero=$2
   and (estado <> 'generando' or reclamado_en is null or reclamado_en < now() - interval '3 minutes')
returning numero;
```

Cero filas devueltas significa que otra petición lo tiene, y ese POST no genera. Verificado con dos POST
simultáneos al mismo bloque: un 202, un 409, una fila, y **un solo cargo de tokens** —comprobado por la fila del
bloque y por la bitácora, que registra una entrada por generación consumada—.

**Corte por tiempo con reloj propio.** El `timeout` del SDK cubre el establecimiento de la respuesta, no la
duración del stream: un bloque tardó 305 s con un `timeout` de 150 s y no abortó nunca. El corte real es un
`AbortController` con `setTimeout` de 150 s cuyo `signal` se pasa a la petición, de modo que el aborto alcanza
al stream a mitad de camino. Va por debajo del vencimiento de 3 minutos para que el fallo llegue con su motivo
en vez de con el síntoma, y `maxRetries` queda en 0 porque el reintento del SDK convertía el corte efectivo en
300 s.

Al cortar, el bloque **vuelve a `en_cola`** y suma un `intentos`; el orquestador lo reintenta una vez; al segundo
corte pasa a `error`. Un bloque lento no es un bloque roto, pero uno que nunca cabe en la ventana no puede
reencolarse para siempre. `intentos` vuelve a 0 al acertar, al encolar desde `/generar`, y cuando alguien pulsa
«Regenerar» en la vista de revisión —que manda `{ reiniciarIntentos: true }`, porque empezar de nuevo a mano no
es el segundo intento de la tanda anterior—. La velocidad en tokens por segundo se **deriva** de
`tokens_salida / duracion_ms` y se muestra por bloque: es lo que distingue un bloque largo de uno lento, y la
mediana de 78.6 tok/s del documento demo hizo evidente que el de 11.6 era carga del API.

**Saldo agotado es definitivo y no es un fallo del bloque.** Un `credit balance is too low` no se arregla
reintentando, y seguir con los otros treinta y nueve produce treinta y nueve errores idénticos que tapan la
causa. Tiene motivo propio, `sin_saldo`, y devuelve el bloque a `en_cola` —no a `error`—: el estado dice la
verdad, que espera turno, y el motivo dice por qué. Marcarlo error mandaba a alguien a buscar un problema en el
prompt que no existía.

**Tres vías, no una.** No todos los bloques salen del modelo. `lib/suplemento/vias.ts` los reparte:
*plantilla* (2, 3, 5, 14) es texto fijo con variables y **no llama al modelo** —cuestan $0 y tardan 0 ms—;
*perfil* (1, 4, 7, 11, 12, 18, 19) redacta desde `perfil_emisor`; *datos* (los 29 restantes) sale de la
evidencia, y once de ellos llevan **tabla armada por código** antes de la llamada (`lib/suplemento/tablas.ts`).

**E5 ES ALCANCE, NO EXENCIÓN.** El alivio NIIF S1 E5 permite que el primer informe se limite a los riesgos y
oportunidades relacionados con el clima. Eso **no deroga la NIIF S1** ni convierte sus requisitos en inaplicables:
S1 sigue aplicando *en lo pertinente* a ese alcance. Hasta el 15 de septiembre de 2026 el evaluador lo trataba como
exención —saltaba todo datapoint `NIIF S1` y ponía en `no_aplica` los bloques cuyos requisitos eran todos de S1—, y
eso hacía dos daños: pintaba de verde requisitos que nadie había cubierto, y dejaba sin fuente a los bloques de
gobernanza y de juicios, que son precisamente requisitos de S1 que el clima necesita. Corregido: **solo C4 apaga
bloques**. E5 viaja al prompt como bandera de alcance en la capa volátil (`banderaAlcanceE5()`), con la instrucción
de acotar los requisitos generales de S1 al clima en vez de omitirlos.

**Fuentes alternativas.** Un requisito puede contestarlo un campo institucional en vez de una solicitud:
`NIIF S2 10(d)` —qué horizontes se evaluaron y por qué esos— es exactamente `perfil.horizontes`, capturado en el
bloque 8. Con el campo lleno el requisito cuenta como cubierto y el bloque **remite** al que lo desarrolla. Antes
de esto, el bloque 21 abría un pendiente por un dato que el documento ya trae escrito unas páginas antes, y se
le exigía a la emisora entregar dos veces lo mismo.

**Prompt por bloque.** Diseñado para caché: primero lo estable —rol, reglas, ejemplo de estilo, índice de los 40
bloques, preferencias del emisor y los requisitos NIIF del bloque— con marca de caché; después lo volátil
—fronteras del bloque, tabla ya armada, datos en JSON con ids, régimen e instrucción de extensión—. Salida
**estructurada con esquema**: `{texto, fuentes_usadas[], pendientes[], notas_revision[]}`.

**Las cinco reglas, escritas después de leer los tres primeros textos.** Ninguno era publicable:

1. **Voz del emisor.** `texto` es la revelación de la emisora, lista para publicarse. Prohibido dentro de él:
   *solicitud, evidencia, expediente, entregado, recibido, validado, IRStrat, plataforma, bloque, datapoint*,
   ids y uuids, y toda narración de cómo se recabó el dato. Un inversionista que lee «el inventario fue
   entregado y validado» está leyendo nuestra cocina, no su información a revelar. Única excepción, para el
   revisor: `[Pendiente: <qué falta> — <solicitud o campo>]`, con formato uniforme. **El servidor rechaza y
   reintenta** si aparece vocabulario prohibido fuera del marcador.
2. **Fronteras del bloque.** La capa estable lleva el índice completo de los 40 bloques con una línea de qué
   cubre cada uno; la volátil dice qué cubre este y qué cubren los contiguos, para no repetirlo. El bloque 29 no
   explica los alivios (bloque 3) ni el método de medición ni C5 (bloque 30). Las fronteras viven en una tabla
   explícita, `lib/suplemento/fronteras.ts`: dónde se corta entre «qué emitimos» y «cómo lo medimos» es una
   decisión editorial, no se deduce del título.
3. **Tabla primero.** En bloques `Tabla + D→T` la tabla la arma el CÓDIGO desde los datos verificados; el modelo
   la recibe ya construida y redacta la prosa que la introduce y comenta. Una cifra que pasa por el modelo puede
   salir redondeada o «corregida». Máximo una mención de cada cifra en prosa, y solo si aporta algo que la tabla
   no dice. Longitud objetivo en la instrucción volátil: para el bloque 29, de 120 a 250 palabras.
4. **Decisiones del emisor.** Campo `notas_revision[]`, que **no se publica**. Ahí van los juicios que el
   redactor no debe resolver: datos disponibles que un alivio exime (el Alcance 3 bajo C4), inconsistencias
   entre lo pedido y lo entregado, revelaciones voluntarias posibles. El texto no incluye esos datos; la nota se
   los ofrece al revisor.
5. **Denominación exacta.** `forma_de_referencia` y `denominacion_formal` se copian carácter por carácter,
   incluido el artículo en minúscula.

**Dos reglas más, escritas al leer el bloque 21 de la primera corrida completa (A5a).** El marcador de pendiente
ya existía; lo que faltaba era cómo se coloca:

6. **El marcador ocupa el lugar del dato y no se anuncia.** Prohibido escribir una frase que prometa algo que
   luego resulta ser un marcador —«la calificación asignada se presenta a continuación» seguido de un
   pendiente—. Si el dato no está, la oración lo dice donde iría el dato y no promete nada alrededor. Un
   borrador que anuncia una tabla inexistente, publicado sin revisar, miente.
7. **Va integrado en su oración, nunca agrupado al final.** Mal: tres párrafos de texto y luego tres marcadores
   seguidos. Bien: «Las emisiones de Alcance 2 ascendieron a [Pendiente: …] toneladas métricas equivalentes de
   CO2.» El revisor tiene que ver el hueco donde está, no en una lista al cierre.

La capa estable lleva además un **ejemplo de estilo**: el bloque equivalente de un informe real, con el nombre
de la emisora sustituido por «la Compañía» y las cifras por marcadores.

El servidor rechaza cualquier respuesta que cite un id que no se le entregó, que use vocabulario de proceso
interno, o cuyos marcadores no lleven el formato pedido. Reintenta **una** vez explicando el error concreto: un
reintento que solo dice «hubo un error» repite el mismo fallo.

**Modelo, por TIPO de bloque** (`lib/suplemento/modelos.ts`, configurable). La comparación de A4 sobre el mismo
bloque 29 con los mismos datos:

| Tipo de bloque | Modelo | Por qué |
|---|---|---|
| `D→T`, `T→E` y sus combinaciones | `claude-fable-5-1` | Hay que decidir qué dice una cifra, qué se calla por un alivio y dónde falta un dato. Sonnet 5 fue correcto pero no detectó que el Alcance 2 llegó sin desagregar entre ubicación y mercado, y metió los ids de las fuentes dentro de la prosa. |
| `Plantilla`, `Tabla` | `claude-sonnet-5` | Redactar sobre un guion fijo, frases que introducen una tabla que armó el código, normalización de estilo. Sin juicio que tomar, y seis veces más barato. |

**Precios verificados el 11 de septiembre de 2026** contra `platform.claude.com/docs/en/about-claude/pricing`.
La constante lleva la fecha para que se note cuándo dejó de ser cierta. Dólares por millón de tokens:

| Modelo | Entrada | Escritura de caché (5 min) | Lectura de caché | Salida |
|---|---:|---:|---:|---:|
| `claude-fable-5-1` | $10 | $12.50 | **$0.25** (0.025x, no 0.1x) | $50 |
| `claude-opus-5` | $5 | $6.25 | $0.50 | $25 |
| `claude-sonnet-5` | $2 | $2.50 | $0.20 | $10 |
| `claude-haiku-4-5` | $1 | $1.25 | $0.10 | $5 |

No hay tope de presupuesto por documento (decisión §8.4), pero el costo se registra por bloque con su desglose
—entrada sin cachear, escritura de caché y lectura de caché se cobran a precios distintos— y se acumula por
documento. **Los tokens de salida incluyen el razonamiento**, que en Fable 5.1 está siempre activo: el bloque 29
generó 1 245 caracteres de texto con 4 666 tokens de salida facturados.

Medido en A4 sobre el bloque 29 con el prompt v3: **$0.13 con el caché caliente**, 26.9 s de llamada y 32.7 s
de reloj de punta a punta. La capa estable son 4 213 tokens y se reutiliza en los cuarenta bloques.

**Esfuerzo de razonamiento, configurable por tipo de bloque** (`ESFUERZO_POR_TIPO` en `modelos.ts`).
Verificado el 11 de septiembre de 2026 contra `platform.claude.com/docs/en/build-with-claude/effort`:
`output_config.effort` acepta cinco niveles —`low`, `medium`, `high`, `xhigh`, `max`—, el valor por defecto de
Fable 5.1 es `high`, y pasar `"high"` explícitamente es idéntico a omitirlo. El esfuerzo afecta a **todos** los
tokens de salida, incluido el razonamiento, que es donde está el costo: en A4 el bloque 29 gastó 2 038 tokens de
salida para 1 245 caracteres de texto.

**Hoy están los nueve tipos en `high`.** La tabla existe para poder medir un barrido de esfuerzo sobre los
mismos bloques, no para adivinar ahora cuál conviene; bajar a `medium` los bloques de plantilla es la primera
prueba que vale la pena. Antes de moverlos, dos cosas:

- **Variar el esfuerzo invalida el caché de prompt.** Los cuarenta bloques comparten prefijo —reglas, ejemplo de
  estilo, índice, emisora— y ese prefijo se cachea *entre* bloques. Con dos niveles de esfuerzo, cada uno
  mantiene su propia copia: se paga la escritura dos veces por documento, no cuarenta. Es asumible, pero hay que
  contarlo en la comparación o el barrido dirá que el nivel barato sale caro.
- Existe un cambio de esfuerzo **por mensaje** que sí conserva el caché (beta
  `mid-conversation-output-config-2026-07-01`), pero sirve para variar el nivel dentro de una conversación.
  Aquí cada bloque es una llamada de un solo turno, así que no aplica.

**Word.** Librería `docx` en `dependencies`. Portada, índice, secciones, encabezados con referencia NIIF (según
preferencia del tenant), tablas, notas al pie con la fuente de cada cifra, anexo de trazabilidad
(bloque → solicitudes → evidencias). Marca de agua "BORRADOR GENERADO, PENDIENTE DE REVISIÓN" hasta la aprobación.

**Inglés.** Se traduce el texto **aprobado** en español, bloque a bloque, con el glosario ES↔EN como restricción.
No se generan en paralelo desde los datos.

**Dependencias nuevas.** SDK de Anthropic, `docx`. Variable `ANTHROPIC_API_KEY` en Heroku y `.env.local`, una llave
por ambiente.

**Validadores de datos y de colocación** (decisión de Esteban del 13 de octubre de 2026). Cuando un validador
rechaza la respuesta del modelo, el bloque tiene un reintento. Después del segundo intento, el resultado depende del
tipo de validador:
- **Datos: el bloque queda en «error» y no entra al documento.** Son los validadores que protegen lo que se afirma:
  - fuentes inventadas;
  - cifras sin respaldo;
  - vocabulario de plataforma;
  - marcadores mal formados;
  - cobertura inválida;
  - declaraciones negativas omitidas, cambios negados, incisos inexactos, rangos incoherentes y hechos solo
    narrativos;
  - remisiones que mandan al lector a lo que no existe: a un bloque que no va en el documento, a uno que no es dueño
    de ningún hecho, o con el ancla de un hecho inventado.
- **Colocación: el bloque queda en borrador.** Son los validadores que solo cuestionan dónde va un contenido
  verdadero:
  - una remisión a un bloque del documento con hechos, pero sin el ancla `[Bn.k]` del hecho al que remite;
  - un texto que reescribe un hecho que desarrolla otro bloque.

  Cada caso se guarda como nota del bloque en la cubeta «validador»: `remision_sin_ancla` o `texto_reescrito`. El
  validador cruzado la reporta como `remision_sin_ancla` o `repite_contenido` («repite contenido del bloque N»), con
  gravedad media en la coherencia. La revisión la muestra en «observaciones del validador». No es un pendiente y no
  bloquea la aprobación.
- **Vigencia de la observación:** la nota se guarda al generar. Si su cita ya no está en el texto actual del bloque,
  porque un revisor la quitó o el cierre la sustituyó por una remisión, el validador cruzado no la reporta
  (`citaVigente`). La nota queda en el bloque.
- **Implementación:** `aceptaConObservacionesDeColocacion` y `remisionesSinAnclaTipadas`
  (`lib/suplemento/hechos/remisiones.ts`).
- **Origen:** el bloque 25 del A8 de v40 quedó en «error» dos veces: primero por una remisión sin ancla y después por
  un texto reescrito del bloque 40.

**Rúbrica externa y cierre del encargo suplemento-calidad (Paso 5c).** Criterio de cierre: coherencia ≥ 4,
tablas ≥ 4 y trazabilidad ≥ 4, calificadas por un lector externo sobre el Word del documento demo `98d57a6a`
en dev.

| Fecha | Word calificado | Resultado |
|---|---|---|
| 9 de octubre de 2026 | Última vuelta de la rúbrica, con 17 bloques regenerados | **3.9**: tablas 4, trazabilidad 4, coherencia 3. No cierra. Quedan la remisión 18→16 y tres inconsistencias del demo |
| 11 de octubre de 2026 | Libro 31c7d5f6 (dueño de los hechos de gerencia en el 17), demo corregido y bloques 1, 6, 16, 17, 18 y 24 regenerados | **Coherencia 4**, con las dos cosas pendientes resueltas. El lector «firmaría con pendientes cerrados». **Criterio de cierre cumplido** |

Lectura del 11 de octubre, en lo que pidió antes del PR (sin regenerar), con los cierres dirigidos de
`lib/suplemento/hechos/cierre.ts`:
- **21:** el pendiente de la respuesta al riesgo de precio al carbono se verificó contra 25 y 17 juntos. La verificación
  de Sonnet 5.5 dio «no responde», así que el pendiente se queda con nota y no se forzó.
- **16:** el pendiente duplicado «órgano que aprueba la estrategia» queda solo en el 15, y el 16 remite con la oración
  completa.

Validador cruzado al cerrar: 12 observaciones (`referencia/suplemento-calidad/paso5c-final/`). Una es el 16→15 de la
decisión anterior: el 15 conserva el pendiente, así que el 16 remite a un pendiente. Las demás quedan como revisión
humana por documento (encargo, deudas).

### 6.1 Excel de taxonomía con respuestas (encargo 2026-10-13-excel-respuestas-narrativas)

- **Respuestas** (`respuestas_datapoint`, `lib/suplemento/respuestas.ts`): una por código del catálogo (destino
  taxonomía, hasta 4 oraciones) y una por datapoint de conceptos text o text block del Formato electrónico (hasta 6
  oraciones y 900 caracteres). Se generan al aprobar un documento, desde las versiones aprobadas de los bloques y los
  hechos de su cobertura; el código decide no aplica, pendiente y captura, y el modelo solo resume el bloque dueño.
  Un documento aprobado nuevo reemplaza las del anterior.
- **Regenerar solo una fila** (decisión de Esteban del 10/11/2026, v0.56): sobre un documento aprobado cuyo libro ya se
  leyó, «regenerar solo esa fila» se hace con `scripts/formato/regenerar-una-respuesta.mjs` y las claves pedidas, que
  guarda solo esas filas. Nunca con una corrida completa (`POST /api/suplemento/<doc>/respuestas` o
  `regenerar-respuestas-dev.mjs`): esa corrida regenera y guarda también las respuestas que nunca se reutilizan
  (NIIF S2 21(a) y B65(e)) y cambia celdas ya leídas. Origen: corrección de FN-CB-550a.2 del demo v6.2, cuya corrida
  completa cambió K100; se restauró el texto entregado.
- **Publicación:** la columna «Respuesta» (E) de la hoja «Taxonomía NIIF S1 S2» lleva las respuestas del último
  documento aprobado; sin ellas, «En preparación». El auditor descarga este libro y nunca ve un borrador. Con el
  generador apagado, la columna no se agrega. Los incisos hijos van agrupados bajo su padre.
- **Marcadores:** la base guarda `[Pendiente: … — …]`; el Excel de taxonomía escribe «Pendiente: … — …» en texto plano
  y el Formato electrónico deja la celda vacía. Ninguna celda exportada empieza con «[».
- **«No aplica · E5»:** los códigos de NIIF S1 sin sección propia, con el alivio E5 vigente, llevan la oración del
  alivio y, si tienen par, «La información correspondiente a este requisito, en lo relativo al clima, se revela conforme
  a NIIF S2 X.» (texto aprobado por Esteban el 24/10/2026; sin vocabulario de plataforma, §5).
- **Alivios en las hojas de datos** (borrador y aprobado, como el Word): C4 deja fuera Alcance 3 (total y categorías),
  C3 deja fuera los comparativos del año anterior y E5 deja fuera las hojas de NIIF S1; las celdas dicen «No revelado ·
  alivio C4», «… C3» o «… E5».
- **Hoja «Leyenda»:** explica que las hojas de datos son capturas validadas y salen con o sin suplemento, que la
  columna «Respuesta» sale solo desde documento aprobado, y qué significa «No revelado · alivio».
- **Remisiones:** «Ver sección N · título», con N la numeración consecutiva del Word.
- **Formato electrónico** (revisión externa del formato, 13 de octubre de 2026): se escribe sobre una copia de la
  plantilla A NIVEL ZIP/XML —solo la columna K, la «Tabla NIIF» y la hoja «Leyenda»—, porque las 23 tablas-plantilla de
  la BMV son imágenes en celda (xl/richData, xl/metadata.xml) que una librería que reescribe el libro pierde; un
  validador impide entregar si una imagen quedó desenlazada o un «#VALUE!» suelto. La plantilla (sin respuestas de la
  referencia) vive en Storage. «No revelado · alivio C4» solo para cifras de Alcance 3; la selección de actividad y el
  sector SASB salen del Perfil (`actividades_financieras`, `sector_sasb`) y las secciones de emisiones financiadas de
  una actividad en la que la emisora no participa dicen «No aplica por actividad». Los conceptos sin datapoint con
  bloque dueño se responden desde su bloque (`fila:N`). Un código de lista del formato («[815200] …») sí empieza con «[».
- **Métricas NIIF S1 46–50** (tercera lectura del Formato, 14 de octubre de 2026): una instancia por riesgo u oportunidad
  y métrica de NIIF S2 29 (`lib/formato/instancias.ts`), con las métricas que elige el consultor en el registro de clima
  (`metricas_asociadas`) o la regla por defecto (transición → 29(b), 29(e); físico → 29(c), 29(e); oportunidad →
  29(d), 29(e)); cada instancia lleva solo los datos de su riesgo; verificación «No» salvo la GEI con su verificador.
  La misma fuente llena las filas iteradas del Formato y la hoja «NIIF S1 46-50» del Excel de taxonomía; con E5, las
  hojas de NIIF S1 llevan la información sobre clima con la oración del alivio (S1 51, los objetivos climáticos).
- **Regeneración por cambio de bloque:** al aprobar una versión nueva se reutilizan las respuestas del modelo del
  aprobado anterior cuyos bloques tienen el mismo texto aprobado; solo se regeneran las de los bloques que cambiaron.
- **Pantalla:** en Cobertura, «Excel de taxonomía» (como siempre) y «Formato electrónico NIIF» (con el generador
  encendido; deshabilitado con el motivo si no hay documento aprobado; el auditor no lo ve). Al aprobar, aviso de que
  los Excel incorporan las respuestas.
- **Perfil y capturas nuevas:** clave de cotización, tipo de instrumento, fiduciario, número de fideicomiso, hechos
  posteriores, actividades financieras, sector SASB y métricas por industria (Perfil); métricas asociadas (registros de
  clima); origen del objetivo (objetivos).

---

## 7. Flujo de usuario

1. En Cobertura, junto a "Excel de taxonomía", el botón **"Suplemento S1 y S2"**. Visible para staff y admin del cliente.
2. Pantalla previa: **semáforo de 40 bloques**. Verde: datos completos. Amarillo: saldrá con pendientes (lista qué
   solicitud o campo del Perfil falta, con enlace). Gris: no aplicable en este régimen. Botón "Generar".
3. Generación con progreso bloque a bloque. Se puede salir; se retoma.
4. Vista de revisión: cada bloque con texto, fuentes (enlaces a solicitud y evidencia), "Regenerar" y edición en
   línea. Estados: *Borrador generado → En revisión → Aprobado*.
5. "Descargar Word" disponible desde Borrador, con marca de agua. **"Aprobar" bloqueado mientras exista al menos
   un `[Pendiente]`**; la pantalla lista cuáles.
6. Aprobación: puede hacerla el admin del cliente o el staff de IRStrat (decisión §8.3). Se registra quién.
7. "Generar versión en inglés" solo sobre un documento Aprobado.
8. Registro visible para staff: quién generó, quién aprobó, cuándo, versión, costo, modelo.

Preferencias del tenant (en `perfil_emisor`), una vez, editables: forma de referencia a la entidad; denominación
formal; idioma(s); encabezados con o sin referencia de párrafo; firmante de la carta.

---

## 8. Decisiones de negocio (tomadas el 10 de septiembre de 2026)

| # | Decisión | Resolución | Efecto en el diseño |
|---|---|---|---|
| 1 | Quién captura el Perfil del emisor | Cliente e IRStrat, ambos | Un formulario, dos accesos (portal y panel), auditoría de quién guardó |
| 2 | Severidad de riesgos | Varía por cliente según su propia matriz | Puntaje, probabilidad e impacto por registro; rangos y niveles configurables por tenant (`matriz_riesgos`) |
| 3 | Quién aprueba | Admin del cliente o IRStrat | Sin regla nueva de autorización; el rol admin_cliente ya entra al panel. Se registra quién aprobó |
| 4 | Presupuesto | Sin tope por documento | Se mantiene el límite de generaciones por mes como salvaguarda operativa, no económica. El límite de gasto vive en la Consola |
| 5 | Segundo año de adopción | Se planea desde ahora | Régimen por ejercicio en mapeo y plantilla (§3.1); prueba en A9 |

---

## 9. Orden de construcción

| Paso | Contenido | Dependencias | Estado |
|---|---|---|---|
| ✅ A1 | Renombres (botón, menú). Extraer `lib/reporte/ensamblar.ts` del export; el Excel lo consume; prueba celda por celda con `verify:export` | Ninguna | **Completo · 10 sep 2026** |
| ✅ A2 | Migraciones aditivas (§5) en dev. Mapeo `lib/suplemento/bloques.ts` cruzado contra los 91 códigos reales, con validación en arranque. Anexar el mapeo a esta especificación | A1 | **Completo · 10 sep 2026** |
| ✅ A3 | Formulario del Perfil del emisor (portal y panel) y captura de severidad en registros de clima. Semáforo de completitud, sin IA | A2 | **Completo · 11 sep 2026** |
| ✅ A4 | SDK, un bloque de extremo a extremo (#29 GEI: tabla + texto) con caché y salida estructurada; comparación de modelos con datos del tenant demo | A3, crédito en Consola | **Completo · 11 sep 2026** |
| ✅ A5a | Los 40 bloques en régimen primer año por vía (plantilla, perfil, datos) con once tablas armadas por código; `POST /generar` con cola explícita, reclamo atómico, concurrencia 3 y corte por tiempo; vista de revisión con edición en línea, regeneración por bloque y aprobación bloqueada con pendientes; botón del semáforo para staff. Documento demo completo: 39 borradores + 1 no aplica, $7.5579, 27.7 min de cómputo | A4 | **Completo · 15 sep 2026** |
| A5b | Que los 40 bloques alcancen el nivel de CADU, que hoy no alcanzan por falta de insumo y no de prompt. Cuatro frentes: (1) **adjuntos del perfil como insumo** —lo que hoy se marca `derivable_de_adjunto` se lee y se propone, con revisión antes de insertar— (**construido** en el Paso 2 de suplemento-calidad, §3.2; la revisión es la del borrador del bloque); (2) **evidencias documentales** leídas para resolver los datapoints de los bloques 6, 10, 22, 23, 27 y 28, que no tienen hoja narrativa que los alimente; (3) **ejemplos de estilo y estructura POR BLOQUE desde CADU**, no uno solo para todo: hoy la capa estable lleva un único ejemplo y los bloques de estructura distinta —tabla más párrafo por fila, línea de tiempo, escenarios— no tienen de dónde copiarla; (4) `registros_clima.concentracion`, `.impactos_potenciales` y `.respuesta` (text, nullable), capturables en `/admin/registros`, para que el bloque 21 pase de la tabla resumen al párrafo por riesgo de CADU pp. 23–24; (5) **solicitudes con varias capturas confirmadas entregan TODAS al prompt, con su etiqueta**. Hoy `entregaPorSolicitud` colapsa cada solicitud a un solo valor —el último confirmado— y una solicitud que resume la composición de una cartera en siete cifras le entrega al modelo una sola, elegida por el orden de inserción. Las demás viajan de contrabando en la descripción, que es prosa: el modelo las copia bien, pero nada las valida ni las suma. Cada captura lleva su etiqueta en `justificacion` y ese par (etiqueta, valor) es lo que debe llegar. Al cerrar A5b se regeneran de una sola vez los 40 bloques con el prompt y los datos ya completos | A5a | Pendiente |
| A6 | Word con estilos, marca de agua y anexo de trazabilidad. **Frentes (2) y (3) hechos en el Paso 4 de suplemento-calidad** (historial con restauración, confirmación antes de regenerar una edición, versiones aprobadas en el Word; §6); queda el (1), anexo de trazabilidad. **A6 mínimo está hecho** (portada, índice, bloques con su referencia NIIF, tablas, marca de agua mientras no esté aprobado). Falta: (1) el **anexo de trazabilidad**; (2) **versiones por bloque con historial de ediciones humanas** — hoy `documentos_bloques` guarda un solo texto y `editado_por`/`editado_en`; una edición a mano pisa lo generado sin dejar rastro de qué decía antes, y la regeneración pisa la edición sin dejar rastro de que existió. Hace falta una tabla de versiones por bloque, con autor, fecha y origen (modelo o persona), como la que ya tienen las evidencias; (3) **confirmación antes de regenerar un bloque editado**: el botón «Regenerar» no distingue entre un bloque que nadie tocó y uno que un revisor reescribió, y en el segundo caso destruye trabajo humano sin avisar. Pasó el 15 de septiembre de 2026 con el bloque 4; el texto se conservó porque alguien se acordó de copiarlo antes | A5b | Pendiente |
| A7 | Glosario ES↔EN y versión en inglés | A6 | Pendiente |
| A8 | Límites por tenant, auditoría, prueba de aislamiento con dos tenants, app Heroku de dev para demo a Manuel | A7 | Pendiente |
| A9 | Régimen años subsecuentes: segundo reporte del tenant demo con ejercicio anterior, comparativos, Alcance 3 | A8 | Pendiente |
| A10 | Pre-carga asistida desde documentos de análisis de riesgos y estudios de materialidad: extracción a esquema fijo con página de origen y confianza por campo, y revisión fila por fila antes de insertar (§3.2b) | A8 | Pendiente |

Todo en `dev/ajustes-sep26` contra `traceline-dev`. Nada toca staging hasta que Manuel vea A8.

---

## 10. Despliegues

### staging · release v27 · 17 de septiembre de 2026 · `c50dd83`

**Qué se desplegó: la vitrina, no el generador.** Cuatro commits sobre `b71a2bf`
(release v26), traídos por fast-forward desde `hotfix/suplemento-vitrina`, sin
commit de merge. Nada del generador del Suplemento —ni A5a ni A6— viaja en este
release: sigue en `dev/ajustes-sep26`.

Contenido:

- Los cuatro botones de Cobertura renombrados sin verbo, y «Suplemento S1 y S2»
  en el estilo oscuro que antes tenía la matriz.
- El botón solo aparece cuando `tenants.es_demo` es verdadero. En staging eso son
  **15 de los 16 tenants**: la emisora de demostración y los catorce mockups de
  prospecto. Es intencional, cada uno recibe el documento con su propio nombre.
- Diálogo con dos opciones. El Word se sirve desde el bucket privado `vitrina`
  de Supabase con `service_role` y, si no está ahí, desde `assets/vitrina/`.
- Al servir el Word se sustituye «Empresa Demo, S.A.B. de C.V.» por el nombre
  del tenant que descarga. **Es de vitrina y desaparece** cuando cada emisora
  genere su propio documento y el nombre salga de su Perfil.
- Cada descarga queda en la bitácora con quién, qué emisora, qué formato y de
  dónde salió el archivo.

**Cómo se enciende el PDF el jueves.** La opción «Informe con diseño (PDF)» sale
deshabilitada con la leyenda «En preparación» porque el objeto no existe todavía.
Para activarla basta con **subir `suplemento-demo.pdf` al bucket `vitrina` desde
el dashboard de Supabase**: sin commit, sin despliegue y sin reinicio. La
comprobación se hace en cada petición contra el listado del bucket. Verificado en
dev haciendo el ciclo entero —apagada, subir, habilitada, quitar, apagada— con el
servidor corriendo. Para apagarla otra vez, se borra el objeto.

Verificación en staging tras el release:

| | Resultado |
|---|---|
| Admin de CLEPSA: cuatro botones, diálogo, PDF en «En preparación» | ✓ |
| Word descargado con «Libramiento Elevado de Puebla (CLEPSA)» × 36, sin rastro de «Empresa Demo» | ✓ |
| Bitácora con `origen: bucket` | ✓ |
| Grupo Carso (`es_demo` falso): sin botón de Suplemento | ✓ a nivel de dato y de ruta (404); no observado en pantalla, porque staging no tiene cuenta que vea ese tenant |
| Excel de taxonomía de un mockup, intacto | ✓ 376 050 bytes |
| Consola del navegador limpia | ✓ |

**El PDF quedó activo el 17 de septiembre de 2026 a las 14:17**, subido al bucket
`vitrina` de staging: 5 445 827 bytes, 21 páginas. La opción se encendió sola,
**sin desplegar, sin reiniciar y sin commit**, que era justo lo que el diseño
buscaba. Verificado con la cuenta de CLEPSA: opción habilitada y descarga de
5 445 827 bytes con firma `%PDF-`, y `origen: bucket` en la bitácora.

Punto de reversión: `heroku releases:rollback v26`.

### staging · release v28 · 17 de septiembre de 2026 · `2bd951c`

Un solo commit sobre v27, por fast-forward desde `hotfix/vitrina-textos`: el
diálogo explica qué personaliza cada formato y qué no.

**El PDF lleva el contenido de Empresa Demo para las quince emisoras, y es una
decisión tomada, no una carencia.** El Word se sirve con el nombre de quien
descarga; el PDF no, porque sustituir texto dentro de un PDF exige re-tipografiar
la línea y un renglón descuadrado en el documento con el que se vende es peor que
un nombre ajeno. Al llegar la maqueta real se comprobó que dice «Empresa Demo,
S.A.B. de C.V.» cuarenta y una veces en el cuerpo, así que las catorce emisoras
de vitrina reciben un Word con su nombre y un informe con diseño que no.

Se decidió servirlo igual para todas y **decirlo en el diálogo**, antes de la
descarga: decirlo cuesta dos renglones, que un prospecto abra el informe y
encuentre el nombre de otra emisora cuesta la reunión. **No se prevé una versión
genérica del PDF**; el informe propio de cada emisora llegará cuando genere su
suplemento y el nombre salga de su Perfil.

Los textos, tal como quedan:

- **Contenido en Word** — «Generado a partir de la información de la plataforma,
  con el nombre de tu emisora.»
- **Informe con diseño (PDF)** — «Muestra de la maquetación sobre el contenido de
  una emisora de ejemplo (Empresa Demo). El informe de tu emisora se producirá
  con su propia identidad al generar el suplemento.»

Verificación tras el release, con la cuenta de CLEPSA: los dos textos en
pantalla, Word con «Libramiento Elevado de Puebla (CLEPSA)» × 36 y sin rastro de
«Empresa Demo», PDF de 5 445 827 bytes, dos entradas de bitácora con
`origen: bucket`, consola limpia. Punto de reversión: `heroku releases:rollback v27`.

### staging · release v29 · 30 de septiembre de 2026 · `cc033df`

**El rol auditor**: el primer cambio de esquema en staging desde julio. Viene de
`hotfix/rol-auditor` por el PR #1 (merge commit `42dcfc3`), más tres commits de
documentación y herramientas en `main`. Guion y registro completos en el encargo
`docs/encargos/2026-09-29-rol-auditor.md`, §5.1, §5.2 y §7.

Contenido:

- Rol `auditor`, de solo lectura, con barrera restrictiva
  `fn_aplicar_barrera_auditor()` (69 políticas) y canal propio de comentarios.
- `auditor_actividad`, con su pantalla `/admin/auditoria` solo para el
  administrador de IRStrat.
- Cinco migraciones `20260929*`, todas aditivas.

Antes de tocar staging se ensayó el despliegue entero en `traceline-ensayo`, con
este resultado:

- Las migraciones, aplicadas dos veces.
- `e2e:auditor` 57 ✓ y `e2e:auditor:rutas` 90 ✓, con un auditor de utilería
  sobre Empresa Demo que se borró al terminar.
- Los Excel de CLEPSA, Banco Base y Grupo Carso, idénticos celda por celda.
- Grupo Carso, idéntico en filas y md5, sin ningún rol cambiado.
- El código de `main` anterior, verificado sobre la base ya migrada.

Orden en staging:

1. Rotación de las **7 cuentas del seed** que entraban con la contraseña versionada.
2. Línea base.
3. Migraciones.
4. `git push heroku main`.

Verificación en staging tras el release:

| | Resultado |
|---|---|
| Migraciones | 33 de 33, barrera 69, enum `auditor` presente (verificado por Esteban con psql) |
| Excel de taxonomía de CLEPSA, Banco Base y Grupo Carso, frente a la línea base | ✓ idénticos celda por celda |
| Vitrina de Banco Base (Word y PDF) | ✓ 200, `origen: bucket`, Word sin «Empresa Demo» |
| Instantánea de Grupo Carso (18 tablas + storage, filas y md5) y roles de todos los usuarios | ✓ intacta (Esteban) |
| Logs de Heroku | ✓ sin errores (Esteban) |

**Fallo de la verificación automática, corregido después.** `migrar-remoto.sh`
falló en el paso «migration list» con «no se leyó ninguna fila», aunque las
migraciones sí se aplicaron. La causa: la CLI 2.109 imprime la tabla con los
valores entre comillas invertidas cuando la ejecuta una persona, y JSON cuando
la ejecuta un agente. Se corrigió en `8a5a922`.

Punto de reversión: `heroku releases:rollback v28`.

### staging · release v30 · 1 de octubre de 2026 · `56ee50b`

**El registro de actividad del auditor ya no guarda la dirección IP**, por
protección de datos y a petición del cliente. Viene de `hotfix/auditor-sin-ip`
por el PR #2 (merge commit `56ee50b`).

- La migración `20261001120000_auditor_actividad_sin_ip` anula las IP ya
  guardadas y añade `CHECK (ip IS NULL)`. Son dos excepciones aprobadas a la
  regla de migraciones aditivas, anotadas en el encargo §7. Los respaldos de
  Supabase conservan las IP hasta que caducan (7 días).
- La columna no se elimina.

**El código se desplegó antes que la migración, al revés que en v29, y fue a
propósito.** El código de v29 escribe la IP, y con el `CHECK` puesto ese insert
falla. Como el registro falla abierto, la actividad del auditor se habría dejado
de registrar sin que nada se cayera. Ensayado en `traceline-ensayo` con una fila
de prueba con IP: se aplicó 1 migración, quedaron 34 de 34 y `count(ip)` pasó de
1 a 0.

Verificación en staging tras el release:

| | Resultado |
|---|---|
| Migración (Esteban, en su terminal) | 34 de 34, barrera 69; `auditor_actividad`: 0 filas, 0 con IP |
| Excel de taxonomía de CLEPSA, Banco Base y Grupo Carso, frente a los del v29 | ✓ idénticos celda por celda, salvo la fecha del pie («30 sep» → «1 oct», 14 celdas por libro; la línea base era del día anterior) |
| Vitrina de Banco Base (Word y PDF) | ✓ 200, `origen: bucket` |

Lo que no se probó en staging:

- `auditor_actividad` no tenía ninguna fila en staging, así que el registro sin
  IP no se ha visto en producción. Se verá en la primera sesión de la cuenta de
  Deloitte.
- No se repitieron la instantánea de Grupo Carso ni el conteo de errores en los
  logs.

Punto de reversión: `heroku releases:rollback v29`. Una vez aplicada la
migración, revertir el código deja de registrar la actividad del auditor
mientras v29 esté arriba, así que se corrige hacia adelante.

### staging · release v31 · 1 de octubre de 2026 · `d53ae68`

**La vitrina del Suplemento se enciende por emisora** con
`tenants.vitrina_habilitada`, en lugar de depender de `es_demo`. Viene de
`hotfix/vitrina-por-tenant` por el PR #3 (merge commit `d53ae68`), dentro del
encargo `docs/encargos/2026-10-01-mockup-ainda.md` (guion en §5.1).

- Migración `20261001140000_tenants_vitrina_habilitada`, aditiva. La corrió
  Esteban antes del código: la columna quedó en staging, con 19 de 19 tenants
  con la vitrina encendida.

Verificación en staging tras el release:

| | Resultado |
|---|---|
| Excel de taxonomía de CLEPSA, Banco Base y Grupo Carso, frente a los del v30 | ✓ idénticos celda por celda |
| Vitrina de Banco Base (Word y PDF) | ✓ 200, `origen: bucket` |
| Cobertura | ✓ 200 sin errores de página; botón de vitrina en Banco Base y no en Grupo Carso |

Punto de reversión: `heroku releases:rollback v30`.

### staging · release v32 · 4 de octubre de 2026 · `b682627`

**Las evidencias de más de 1 MB vuelven a subir.** Viene de
`hotfix/limite-subida` por el PR #4 (merge commit `b682627`). Sin migración.

- **El fallo.** La subida pasa por una server action, y Next la limita a 1 MB
  por defecto. En v31, un PDF de 1.45 MB subido desde el portal devolvía 500 y
  el usuario veía «Algo salió mal», sin que se escribiera nada. Se encontró al
  preparar el Paso 1 del encargo de captura sugerida.
- **El arreglo.**
  - `experimental.serverActions.bodySizeLimit = "26mb"`.
  - Un límite propio de 25 MB por evidencia (`lib/evidencias/limite-subida.ts`).
    El portal y el panel lo comprueban al elegir el archivo, con el mensaje «El
    archivo supera 25 MB; comprímalo o divídalo.», y las dos acciones lo
    vuelven a comprobar en el servidor.
- **En local.**
  - 1.45 MB: sube.
  - 30 MB: se rechaza al elegirlo, sin petición al servidor.
  - No hay e2e del portal para la subida.
- La solución de fondo es la subida directa a storage con URL firmada, en el
  Paso 4 del encargo `docs/encargos/2026-10-04-captura-sugerida.md`.

Verificación en staging tras el release:

| | Resultado |
|---|---|
| Subida de 1.45 MB con `operaciones@empresademo.example` en la solicitud `c0000000-…-0006` de Empresa Demo | ✓ POST 200; las evidencias pasan de 2 a 3 (`prueba-1.45MB.pdf`, v3). Se deja, es demo |
| Excel de taxonomía de CLEPSA frente al del v31 | ✓ idéntico: 3234 celdas en 16 hojas, salvo la fecha del pie (14 celdas) |
| `/login` | ✓ 200 |

No se repitieron Banco Base, Grupo Carso, la vitrina ni la revisión de logs.

Punto de reversión: `heroku releases:rollback v31`.

### staging · v32.1 (solo base) · 4 de octubre de 2026 · `b2c3731`

**El jefe de área puede entregar evidencia.** Viene de
`hotfix/jefe-sube-evidencia` por el PR #5 (merge commit `b2c3731`). No hay
release de Heroku: el cambio es solo de base, y el código desplegado (v32) no
cambia.

- **El fallo, en `main` desde la difusión (`20260826120000`).** El jefe de área
  no podía subir evidencia a una solicitud en «pendiente», «solicitado» o
  «validado».
  - `fn_evidencia_after_insert` mueve el estado con la sesión de quien sube.
  - `fn_valida_vb_area` solo deja al jefe cambiar el visto bueno y `declinada`,
    así que rechazaba la carga entera.
  - Lo encontró el e2e del Paso 4 de captura sugerida.
- **La corrección**, migración `20261004170000_jefe_area_sube_evidencia`, que
  reemplaza el cuerpo de las dos funciones:
  - la carga marca su cambio de estado con `app.estado_por_evidencia`;
  - el trigger del visto bueno deja pasar ese cambio y nada más.
  - Un UPDATE directo del estado por el jefe se sigue rechazando: primero por
    la regla de origen y, aislado, por la del visto bueno.
- **Verificación antes del despliegue:**
  - aplicada dos veces en local y en dev;
  - `e2e:jefe-sube-evidencia` 13 de 13;
  - regresión con el código de `main` en verde: vb-area 43, difusión 40,
    auditor 58, auditor-rutas 92.
- **Despliegue:** Esteban corre `scripts/despliegue/migrar-remoto.sh staging`,
  primero para revisar y después con `--aplicar`. Debe quedar pendiente solo
  `20261004170000` y la barrera debe dar 69.

Migración aplicada en staging por Esteban el 5 de octubre de 2026 con
`migrar-remoto.sh`: 36 de 36, barrera 69, staging al día. Sin release de Heroku:
el código desplegado sigue siendo v32.

Verificación en staging tras la migración:

| | Resultado |
|---|---|
| Migraciones y barrera (Esteban) | ✓ 36 de 36, barrera 69 |
| Excel de taxonomía de CLEPSA | ✓ 16 hojas y 3 234 posiciones de cuadrícula, igual que en v32 (parcial, ver abajo) |
| `/login` | ✓ 200 |

**El Excel de CLEPSA no se pudo comparar celda por celda con el de v32**: esa
línea base se borró con la carpeta de despliegue (`~/despliegue-rol-auditor`)
antes de esta comprobación. Se comparó la forma del libro (hojas y cuadrícula),
que coincide, y el libro descargado hoy queda como línea base del próximo
despliegue en `referencia/lineas-base/v32.1/clepsa.xlsx` (regla «Líneas base del
despliegue», abajo). La migración solo reemplaza dos funciones de trigger de la carga de
evidencia; el export no las usa.

No se probó en staging que el jefe de área suba evidencia, porque escribiría
datos; queda cubierto por `e2e:jefe-sube-evidencia` en local y en dev.

Reversión: volver a aplicar los cuerpos anteriores de las dos funciones (los de
`20260820130000` y `20260826120000`). No hay datos que revertir.

### staging · v33 (release v34 de Heroku) · 5 de octubre de 2026 · `d2124d0`

**El generador del Suplemento, la captura sugerida y la corrección del catálogo NIIF llegan a staging.** Es
el ciclo `dev/ajustes-sep26` completo, por el PR #8 (merge commit `d2124d0`), revisado con el asesor y aprobado
por Esteban. Encargo: `docs/encargos/2026-10-05-generador-a-produccion.md`. El guion está en su §5.2 y el
registro de los Pasos 0 a 5 en su §7.

**Numeración.** Heroku lo publicó como **v34**. El release v33 de Heroku es «Set ANTHROPIC_API_KEY config
vars» (código de v32, `b682627`, con la llave puesta).

**Orden.**
1. Merge del PR (Claude Code, con autorización de Esteban).
2. Migraciones (Esteban, desde `main`).
3. `git push heroku main` (Claude Code). La base se migró antes de que llegara el código; el código anterior
   corre sobre la base migrada (probado en el ensayo).

**Migraciones.** Aplicadas por Esteban con `scripts/despliegue/migrar-remoto.sh staging --aplicar`: 30 de 30,
66 de 66 alineadas, barrera 87. Son las 26 de `dev` renumeradas a `20261005120000 + n minutos` y cuatro más:
- `20261005122600_tenants_generador_activo`;
- `20261005122700_vitrina_apagada_clientes_reales`;
- `20261005130000_catalogo_repunte_riesgos_fisicos` (19 filas de mockups, ninguna de Grupo Carso);
- `20261005130100_reportes_anio_adopcion_demo`.

**Antes del despliegue.**
- **Ensayo** en una copia de staging (`sqpxcxewoznhpwvhxamy`) con la app `traceline-dev`. A8 completo desde
  Heroku:
  - documento completo del demo: 40 de 40 bloques en 9.9 min por $8.93;
  - aislamiento: 8 de 8;
  - subida de 22.4 MB por URL firmada;
  - cola por el Scheduler: en verde.
- **Paso 4:**
  - Grupo Carso intacto salvo la vitrina;
  - Excel con 0 diferencias no esperadas;
  - `main` sobre la base migrada: 26 ✓;
  - e2e del auditor: 58 ✓ y 92 ✓;
  - vitrina: en verde.
- **`ANTHROPIC_API_KEY`** en `traceline-staging`, verificada por nombre.

Verificación en staging tras el release (líneas base en `referencia/lineas-base/v33/`):

| | Resultado |
|---|---|
| Release | ✓ v34 · Deploy `d2124d01`; `web.1` up; `/login` 200 |
| Grupo Carso: instantánea después de migrar (Esteban) contra `antes/instantanea.txt` | ✓ 18 de 19 líneas idénticas. La de `tenants` cambia solo por `vitrina_habilitada` true → false, al md5 exacto que dio ensayo (`a3b0f51f…`) |
| Banderas de §3 por consulta (`comprobar-v33.mjs --despues`) | ✓ 20 de 20. Mockups y Empresa Demo: generador y lectura encendidos. Grupo Carso: vitrina, generador y lectura apagados. Topes 10 y 500. Vitrina igual que antes del despliegue en las 19 de demostración (AINDA apagada) |
| Año de adopción | ✓ 0 reportes de demostración sin año; Grupo Carso sin año |
| Excel de taxonomía de CLEPSA, Banco Base y Grupo Carso contra la línea base (`comparar-excel-v33.mjs`) | ✓ 0 diferencias no esperadas en los tres. 475 esperadas en cada uno: 3 hojas renombradas, 382 celdas del índice con texto de la plantilla nueva, 88 descripciones del catálogo y 2 títulos. Además, idénticos celda por celda a los que dio ensayo con el mismo código |
| Vitrina de Banco Base | ✓ Word y PDF 200, los dos desde el bucket, sin «Empresa Demo», 2 filas de bitácora |
| Generador de Empresa Demo (`POST …/generar`) | ✓ 200. Deja el documento con sus bloques en cola, sin llamar al modelo; cuenta 1 de las 10 corridas del mes |
| Logs (solo conteos) | ✓ desde v34: 0 respuestas 5xx, 0 `Error:`, sin caídas. En las 1500 líneas anteriores hay un `Error:` del 4/10 a las 18:14 UTC, de v32 |

Pendiente: el job de la cola en el Scheduler de staging lo agrega Esteban en el dashboard. La primera
corrida se comprueba por conteo de `evidencias/procesar … status=200` en los logs.

Punto de reversión: `heroku releases:rollback v33 -a traceline-staging`. No es v32: un rollback restaura
también las config vars, y v32 no tiene `ANTHROPIC_API_KEY`. Solo revierte código; las migraciones son
aditivas y se quedan. Antes que el rollback está apagar `generador_activo` por emisora en `/admin/clientes`.

### staging · release v36 · 5 de octubre de 2026 · `be2a3fe`

**Los jobs del Scheduler dejan de llevar variables en su comando.** Viene de `hotfix/cron-sin-secreto` por el
PR #10 (merge commit `be2a3fe`). Sin migración.

- **Por qué.** Al cerrar v33 se vio que la línea `heroku[scheduler.N] Starting process with command …`
  escribía el `CRON_SECRET` sustituido, también con `bash -c` (ver «Jobs del Scheduler sin variables en el
  comando»).
- **Qué cambia.** `scripts/cron/llamar.mjs <ruta>`. Regla en CLAUDE.md v1.8, §6.
- **Numeración.** Heroku lo publicó como **v36**. La v35 es «Set CRON_SECRET config vars»: la segunda
  rotación, que hizo Esteban.
- **Después del release.** Esteban cambió el job de la cola a `node scripts/cron/llamar.mjs
  evidencias/procesar` y rotó `CRON_SECRET` por última vez.

Verificación en staging tras el release (solo conteos y booleanos sobre `heroku logs`; ninguna línea
impresa):

| | Resultado |
|---|---|
| Release | ✓ v36 · Deploy `be2a3fe3`; `web.1` up; `/login` 200; `scripts/cron/llamar.mjs` presente en el slug (`heroku run`) |
| Arranque del job de la cola de las 01:20:49 UTC | ✓ La línea `heroku[scheduler]` lleva exactamente `node scripts/cron/llamar.mjs evidencias/procesar`: 48 caracteres, sin `$` y sin `x-cron-secret` |
| Respuesta | ✓ `POST /api/evidencias/procesar` 200, con el secreto rotado |

Punto de reversión: `heroku releases:rollback v35 -a traceline-staging`. Con el código de v34 el job nuevo
fallaría porque no encuentra el script; habría que volver temporalmente al comando con `curl`.

### staging · release v38 · 6 de octubre de 2026 · `003c957`

**Aprobar el Suplemento es solo del staff, también en el servidor.** Viene de `hotfix/aprobar-solo-staff` por el
PR #14 (merge commit `003c957`). Solo código, sin migración. Encontrado durante el Paso 1 del encargo
`2026-10-06-sistema-de-alertas`.

- **El fallo.** `autorizar()` dejaba al administrador del cliente hacer cualquier cambio de estado del documento.
  La pantalla recibía `puedeAprobar`, pero no lo usaba. El admin del cliente veía «Aprobar» y podía aprobar su
  propio Suplemento, y un POST directo también le servía para devolverlo a borrador o sacarlo de `aprobado`.
- **El arreglo.**
  - `autorizar(documentoId, { soloStaff })`; `cambiarEstado` lo exige para `aprobado` y para `borrador`.
    Pasar a revisión sigue siendo de los dos.
  - Un documento aprobado no cambia de estado, para nadie (igual que su texto).
  - La pantalla usa `puedeAprobar`.
- **Antes del despliegue.** `e2e:aprobar-solo-staff`:
  - contra el código sin arreglo, el admin del cliente aprobó el documento (el e2e detecta el hueco);
  - con el arreglo, 7 de 7.

  `tsc`, `eslint` y `verify:export` en verde.
- **Numeración.** Heroku lo publicó como **v38**. La v37 es «Set CRON_SECRET config vars», la última
  rotación del 5/10.

Verificación en staging tras el release:

| | Resultado |
|---|---|
| Release | ✓ v38 · Deploy `003c9570`; `web.1` up; `/login` 200 |
| Cobertura (analista) | ✓ 200, «Cobertura de la taxonomía», sin errores de página |
| Logs desde el release (solo conteos) | ✓ 64 líneas: 0 respuestas 5xx, 0 `Error:`, sin caídas |

Punto de reversión: `heroku releases:rollback v37 -a traceline-staging`.

### staging · release v39 · 6 de octubre de 2026 · `901eae3`

**Sistema de alertas por correo.** Encargo `docs/encargos/2026-10-06-sistema-de-alertas.md`, por los PR #15 (a `dev`) y #16
(a `main`, merge commit `901eae3`), revisados con el asesor y aprobados por Esteban. Qué entra: §11. Orden de v33:

1. Merge (Claude Code).
2. Migraciones (Esteban).
3. `git push heroku main` (Claude Code).

**Migraciones.** Aplicadas por Esteban con `migrar-remoto.sh staging --aplicar`: 2 de 2, 68 de 68 alineadas, barrera 90.
- `20261006120000_perfiles_recibe_resumen_diario`.
- `20261006130000_correos_retenidos`.

Verificación en staging tras el release (solo conteos y booleanos sobre los logs):

| | Resultado |
|---|---|
| Release | ✓ v39 · Deploy `901eae36`; `web.1` up; `/login` 200 |
| Cobertura y «Mi cuenta» (analista) | ✓ 200, sin errores de página |
| Logs desde el release | ✓ 76 líneas: 0 respuestas 5xx, 0 `Error:`, sin caídas |
| Job de 10 minutos | ✓ 22:01 UTC: arranque con `node scripts/cron/llamar.mjs evidencias/procesar`, `POST` 200; vacía los retenidos antes de la cola (0 pendientes) |
| `correos_retenidos` | ✓ El staff la lee (RLS); 0 filas |
| Comentario del auditor de prueba en Empresa Demo | ✓ Con un auditor de utilería creado por la API de administración (autorizado por Esteban por chat). Aviso del comentario: 1 fila, al admin del cliente, `omitido` (dirección `.example`; la emisora es de demostración, así que no se avisa al staff). Aviso de la respuesta del admin del cliente: 1 fila, al auditor, `omitido`. Ninguna fila guarda una dirección. Después se borraron el comentario con su respuesta, las 5 filas de actividad del auditor y la cuenta. Los conteos de perfiles, `auth.users`, comentarios, actividad, retenidos, solicitudes y evidencias quedaron iguales; la bitácora sumó 2, las dos filas de aviso |
| Primer resumen diario | Pendiente: 7/10, 13:00 UTC; se verifica por conteo de `resumen_diario` |

Punto de reversión: `heroku releases:rollback v38 -a traceline-staging`. Revierte solo el código; las migraciones son
aditivas y se quedan. Con el código de v38, el resumen vuelve a ser el digest anterior.

### staging · release v40 · 13 de octubre de 2026 · `e6e3308`

**Suplemento de calidad.** Encargo `docs/encargos/2026-10-11-suplemento-a-produccion.md`, por el PR #25
(`dev/ajustes-sep26` → `main`, merge commit `0d361d9`), revisado con el asesor y aprobado por Esteban. Más el commit
operativo `e6e3308` sobre `main`: `migrar-remoto.sh` acepta el ref en el host o en el usuario del session pooler.
Qué entra: §6 (libro de hechos, validador cruzado, cierre, coherencia, regla de datos y colocación) y el catálogo
partido en 18 incisos (Anexo A). Orden de v33 y v39:

1. Merge (Claude Code).
2. Migraciones (Esteban).
3. `git push heroku main` (Claude Code).

**Migraciones.** Aplicadas por Esteban con `migrar-remoto.sh staging --aplicar`, con la URL del session pooler (en su red
el host directo no resuelve): 18 de 18, **86 de 86 alineadas, barrera 105** (era 90). Son las 16 del encargo de calidad
(`20261006140000` a `20261008140000`) y `20261011120000_versiones_respaldo` y `20261011121000_documentos_cierre_estado`.
Antes, ensayo completo en la copia `vdubzcjtujxayefzhhco` (encargo §7, Paso 4).

Verificación en staging tras el release:

| | Resultado |
|---|---|
| Release | ✓ v40 · Deploy `e6e33089`; `web.1` up; `/login` 200 |
| Logs desde el release | ✓ 105 líneas, 83 peticiones al router: 0 respuestas 5xx, 0 `Error:`, 0 códigos H |
| `comprobar-v40 --despues` | ✓ Banderas de las 21 emisoras idénticas a las de antes; 18 incisos activos; Grupo Carso sin libro, hechos, coherencia ni historial, 0 adjuntos; `GET …/cierre` 200 |
| Excel de CLEPSA, Banco Base y Grupo Carso (`comparar-excel-v40.mjs`) | ✓ 0 diferencias no esperadas en las tres; 435 esperadas en cada una, por las 18 filas de incisos de la plantilla; igual que en el ensayo |
| Grupo Carso, instantánea antes y después de migrar | ✓ Idénticas en las 24 líneas (`mapeo_solicitud_datapoint:incisos|0`) |
| Vitrina de Banco Base | ✓ Word y PDF 200, sin «Empresa Demo», nada sin sustituir; 2 filas de bitácora del mockup |
| Generación completa de Empresa Demo | ✓ Libro de hechos en 24 s ($0.14, 66 hechos); 33 bloques en borrador y 7 «no aplica», **0 fallos**; 26 páginas; Word con `verify:word` en verde; 13.2 min; por bloque, mediana 51 s, p90 80.8 s, máximo 98.2 s; cierre 2 de 5 ($0.01); coherencia 21 observaciones en 121 s ($0.86); validador cruzado 7. **Costo $9.52.** Ninguna petición de más de 30 s: 561 en el cliente (máxima 2.1 s) y 649 en el router (máxima 2.2 s, sin códigos H). Cuenta 1 corrida del mes de Empresa Demo |

Punto de reversión: `heroku releases:rollback v39 -a traceline-staging`. Revierte solo el código; las migraciones son
aditivas y se quedan. En el ensayo, el código de v39 sobre la base migrada dio el Excel idéntico y `verificar-main`
26 de 26.

### staging · release v41 · 14 de octubre de 2026 · `a1d979b`

**Excel de taxonomía con respuestas y Formato electrónico NIIF S1/S2.** Encargo
`docs/encargos/2026-10-14-excel-formato-a-produccion.md`, por el PR #28 (`dev/ajustes-sep26` → `main`, merge commit
`a1d979b`), revisado con el asesor y aprobado por Esteban. Qué entra: §6.1 (respuestas por requisito, columna
«Respuesta», Leyenda, alivios en las hojas de datos, «NIIF S1 46-50» con instancias de métricas) y el Formato
electrónico. Orden de v40 con la plantilla primero:

1. Plantilla del Formato en Storage (Esteban).
2. Merge (Claude Code).
3. Migraciones (Esteban).
4. `git push heroku main` (Claude Code).

**Plantilla.** Subida por Esteban con `scripts/formato/subir-plantilla.mjs --destino staging --subir` al bucket
`documentos`, ruta `plantillas/formato-electronico/2025/plantilla.xlsx`: 6,424,008 bytes, sha256
`eb09aa55c5a6073fe9d3ec299f08cbac0b2a0c1fd4dc8ec4a2c00ffefc146786` antes = después = esperado. Claude Code lo comprobó en
solo lectura antes del merge y otra vez después del release.

**Migraciones.** Aplicadas por Esteban con `migrar-remoto.sh staging --aplicar`: 5 de 5, **91 de 91 alineadas, barrera
108** (era 105). Son `20261013120000_respuestas_datapoint`, `20261013130000_perfil_formato_electronico`,
`20261013140000_perfil_actividad_sasb`, `20261013150000_perfil_metricas_industria` y
`20261014120000_metricas_asociadas_origen_objetivo`. Todas aditivas y sin relleno. Antes:
- verificaciones previas (Paso 2): ninguna columna ni la tabla existían, ningún documento aprobado y `perfil_emisor`
  vacío;
- ensayo completo en la copia `wbvqrjqlfmlnbtpejvnm` y A8 en `traceline-dev` v19 (encargo §7).

**Respuestas al desplegar:** ninguna. La regla de Esteban las pide solo para los documentos aprobados que ya existan en
emisoras `es_demo`, y staging no tiene ninguno: el único documento es el de Empresa Demo, en borrador.

Verificación en staging tras el release:

| | Resultado |
|---|---|
| Release | ✓ v41 · Deploy `a1d979b8`; `web.1` up; `/login` 200 |
| Logs desde el release | ✓ 70 líneas, 47 peticiones al router: 0 respuestas 5xx, 0 `Error:`, 0 códigos H; máxima 1.35 s |
| `comprobar-v41 --despues` | ✓ Banderas de las 21 emisoras idénticas a las de antes; columnas nuevas legibles y vacías (Grupo Carso en null); `respuestas_datapoint` con 0 filas; plantilla con el sha256 esperado; usuario de área 307 a `/portal` |
| Formato electrónico | ✓ Empresa Demo 409 «aún no hay un documento aprobado con sus respuestas» (esperado hasta que haya uno); Grupo Carso 409 «generador apagado» (Cobertura no le muestra el botón); afirme 409. El 200 se probó en la A8: 23 imágenes enlazadas, 0 `#VALUE!` |
| Excel de CLEPSA, Banco Base, Grupo Carso y Empresa Demo (`comparar-excel-v41.mjs`) | ✓ 0 diferencias no esperadas en las cuatro. Esperadas: 149, 149, 73 y 247, igual que en el ensayo. Grupo Carso: Leyenda, pie y 6 instancias de métricas de sus 3 registros (solo la métrica; verificación y método vacíos), sin columna E ni esquema |
| Grupo Carso, instantánea antes y después de migrar | ✓ Idénticas en las 26 líneas (`v41:columnas_nuevas_con_valor|0`, `v41:respuestas_datapoint|0`) |

Punto de reversión: `heroku releases:rollback v40 -a traceline-staging`. Revierte solo el código; las migraciones son
aditivas y se quedan, y la plantilla en Storage no estorba al código de v40. En el ensayo, el código de v40 sobre la base
migrada dio el Excel idéntico en las cuatro emisoras.

### staging · release v42 · 28 de octubre de 2026 (29/10 00:50 UTC)

**Resultado (runbook `docs/encargos/2026-10-28-runbook-v42.md`, v3).**
1. **Privilegios de `service_role`:** staging igual a dev: 37 tablas con los 7 privilegios, 0 distintas. Staging ya
   tenía SELECT sobre `capturas_valor`, así que el `grant` de la tercera migración no cambió nada ahí.
2. **Foto «antes»** (00:38 UTC): 22 emisoras × 116 códigos, 920 solicitudes y 1,436 enlaces.
3. **Migraciones** (Esteban, `migrar-remoto.sh staging` en tres pasadas): las cuatro en un `db push`; 95 de 95 y
   barrera 108.
4. **Plantilla:** Esteban respaldó la de v41 (`eb09aa55…146786`, 6,424,008 bytes, en `~/Downloads/v42/`), la reemplazó
   a mano y la verificó con `subir-plantilla.mjs` en modo lectura: sha256 `217912465e5c…bad46`, 6,423,970 bytes
   (= local).
5. **Release:** `git push heroku main` por Claude Code con autorización de Esteban por chat → **v42**, `Deploy
   cf2dda3b`, `web.1` arriba a las 00:51:01 UTC.
6. **`comprobar-v42.mjs --destino staging`** en verde (solo lectura, con autorización de Esteban):
   - `/login` 200;
   - 22 emisoras en la base y en la foto «antes»;
   - foto «después»: 22 × 121, con 920 solicitudes y 1,436 enlaces sin cambio. La diferencia es exactamente la esperada
     (`esperado-cobertura-v42.json`, 110 celdas): los 5 códigos nuevos en las 22 emisoras, sin solicitudes y «sin
     solicitud». Los totales «sin padres» de las 22 emisoras cuadran con los de antes;
   - plantilla en Storage `217912465e5c…`;
   - Formato de Empresa Demo 409, «aún no hay un documento aprobado con sus respuestas», como en v41.
7. **Logs desde el release:** 21 líneas y 3 peticiones; 0 respuestas 5xx, 0 `Error:`, 0 códigos H; máxima 672 ms.

8. **Documentos aprobados** (consulta de solo lectura con autorización de Esteban, 29/10 después del release): en las 22
   emisoras hay **0 documentos aprobados** y **0 filas de respuestas**. El único documento es uno de Empresa Demo, sin
   aprobar. Como la firma por respuesta hace que la primera corrida de un aprobado regenere todas sus respuestas, en
   staging esa regeneración completa no afecta hoy a ningún documento: ocurrirá con el primer aprobado de cada emisora,
   igual que en cualquier generación nueva. El despliegue no dispara ninguna.


**Deuda S2 del suplemento y corrección del mapeo del Formato electrónico.** Encargo
`docs/encargos/2026-10-24-deuda-s2-formato.md`. Registro abierto el 25 de octubre de 2026 al preparar la Fase 4; el
release a staging se anota aquí cuando ocurra, después de la lectura externa del Formato v4.

**Qué entra:** mapeo del Formato corregido en 18 filas; alta de `NIIF S2 21(a)` (bloque 10); códigos padre
`NIIF S2 13 (a)a(b)`, `14 (a)(i)a(v)`, `16 (b)a(d)` y `22 (a)a(b)`; texto «No aplica · E5» nuevo; K84 y K64 como
síntesis; «No revelado · alivio C4» en las filas 433 y 437; voz en tercera persona obligatoria en las respuestas.

**Migraciones** (las ejecuta Esteban con `scripts/despliegue/migrar-remoto.sh staging --aplicar`, en orden):
`20261024120000_catalogo_s2_21a`, `20261024130000_catalogo_padres_fase3`,
`20261026120000_decidir_sugerencia_sin_doble_captura` y `20261027120000_perfil_fideicomitente_administrador`. Las dos
primeras son solo filas del catálogo, idempotentes, con la barrera del auditor. La tercera reemplaza el cuerpo de
`fn_decidir_sugerencia` con la misma firma (aditiva, OK de Esteban del 26/10): responde 409 «Esta evidencia ya tiene una
cifra confirmada.» si la evidencia ya tiene cifra, y agrega `grant select on capturas_valor to service_role`. La cuarta
(encargo `2026-10-26-formato-afirmaciones-y-voz`, Fase 5) agrega a `perfil_emisor` dos columnas nullable,
`fideicomitente` y `administrador_patrimonio`, para las filas 17 y 19 del Formato electrónico, y llama a la barrera del
auditor; aplicada en dev el 27/10.

**Plantilla del Formato electrónico en Storage de staging: reemplazar el día del despliegue.** Staging tiene la de v41
(sha256 `eb09aa55…146786`); v42 lleva la limpia de la Fase 5 del encargo `2026-10-26-formato-afirmaciones-y-voz`
(sha256 `217912465e5c0d2141604250f3946f147c6cc0953a4b10df3a8cbeecec9bad46`, 6,423,970 bytes, sin la nota «pendiente de
catálogo SASB» en A2 de «Métricas SASB»), en Storage de dev desde el 28/10. El registro por ambiente está en
`scripts/formato/subir-plantilla.mjs` (`SHA_ESPERADO`), que para staging ya tiene el sha256 nuevo. El script sube sin
reemplazar: Esteban reemplaza el archivo a mano y el script lo verifica en modo lectura, y esa verificación bloquea el
despliegue. Guion del día: `docs/encargos/2026-10-28-runbook-v42.md`.

**Antes de migrar, privilegios de `service_role`:** se corre `scripts/despliegue/privilegios-service-role.sql` (solo
lectura) contra staging y se compara con dev, donde las 37 tablas de `public` tienen los 7 privilegios (consulta del
26/10). Si staging no tiene SELECT de `service_role` sobre `capturas_valor`, el `grant` de la tercera migración sí cambia
algo ahí, y se anota en este registro. Si falta otro privilegio que el código usa con service role, se detiene el
despliegue y se avisa. Antes y después, foto con `scripts/despliegue/foto-cobertura.mjs --destino staging` y
comparación contra la diferencia esperada escrita antes: los 5 códigos nuevos en todas las emisoras, sin solicitudes y
«sin solicitud»; ninguna otra celda emisora × código cambia.

**Cambio visible en Cobertura (para avisar a quien mire los porcentajes).** Desde v42 los códigos padre (los 4 que ya
existían: `NIIF S2 25 (a)(i)a(v)`, `NIIF S1 44 (a)(i)a(v)`, `NIIF S2 36 (a)a(d)` y `NIIF S2 36 (e)(i)a(iv)`, y los 4
nuevos) son filas de agrupación, marcadas «Agrupa incisos · no cuenta», y **no entran a conteos ni porcentajes** del
tablero ni del informe. Los totales y porcentajes NIIF de cada emisora cambian aunque no cambie ninguna solicitud: en
el demo de dev, NIIF pasa de **113 códigos con 73 cubiertos (65 %)** en v41 a **109 con 70 (64 %)** en v42 (foto de la
Fase 3 del encargo, 24 de octubre de 2026). La comparación de la foto exige, emisora por emisora, que los totales
«sin padres» de después sean los de antes menos los padres que ya existían y más los códigos nuevos que no son padre.

**Respuestas: regeneración completa en la primera corrida de cada documento.** La versión de prompt de cada respuesta
lleva desde v42 una firma del pedido (hash de la descripción y de los hechos), y una respuesta previa solo se reutiliza
con la misma firma. Ninguna respuesta guardada antes de v42 la tiene, así que **la primera generación de respuestas de
cada documento después del despliegue las regenera todas** (en el demo de dev: 0.5281 USD, 194 respuestas). Las
siguientes reutilizan las que no cambiaron. El despliegue no dispara ninguna: solo se generan al aprobar un documento.
Al registrar v41 staging no tenía documentos aprobados; se vuelve a comprobar el día del despliegue.

**Demo v4 en `traceline-dev` (25 de octubre de 2026): documento aprobado vigente del demo de dev.** El documento
`3487cb77` (versión 4, Empresa Demo, los 8 editoriales) se generó completo en `traceline-dev` v20 y se aprobó en v21
(`13bfde4`) el 26/10 a las 01:20 UTC, por la pantalla y como el staff del seed. **Reemplaza al v3 (`99992cd3`) como
documento aprobado vigente**: de él salen las respuestas del Excel de taxonomía y el Formato electrónico. El bloque 10 se
regeneró solo, después de dar al generador el hecho de transparencia como prestado (PR #33): NIIF S2 21(a) queda
«cubierto», sin pendiente. Costo del v4:

| Paso | USD |
|---|---:|
| Generación de los 39 bloques (14.7 min; 38 en borrador y 2 «no aplica») | 11.1514 |
| Pasada de coherencia | 1.0326 |
| Cierre de pendientes | 0.0000 |
| Bloque 10 regenerado (segundo intento; el primero se cortó a los 150 s y su costo no se registra) | 0.5933 |
| Respuestas al aprobar (194 filas, 187 s; regeneración completa por la firma del pedido) | 0.5300 |
| **Total registrado** | **13.3073** |

El costo del documento (`documentos_generados.costo_usd`) queda en 11.4060: suma los costos vigentes de sus bloques, con
el del bloque 10 nuevo en lugar del primero (0.3387).

**Carga en dos momentos y lectura de escaneados** (encargo `docs/encargos/2026-10-26-carga-lectura-primero.md`, en
`main` desde el 26/10):
- **Carga:** archivo y periodo → «Subir y leer» → la pantalla consulta la lectura (`GET /api/evidencias/lectura`) hasta
  90 s → paso 3 prellenado con cifra, unidad, periodo, fuente y cita (Confirmar / Corregir), o el paso 3 manual con la
  línea de por qué no hay sugerencia. Igual en el panel. Una evidencia tiene a lo más una cifra confirmada: no se sugiere
  sobre una evidencia con cifra, ni al generar ni al guardar, y «por decidir» no la cuenta.
- **Corrección de la lectura de escaneados.** Hasta v41, el transcriptor de visión podía anotar una lectura parcial bajo
  una línea [ilegible] (el 26/10 anotó «se alcanza a leer "46,350 kWh"» en una factura cuyo total viene encimado), y esa
  nota podía salir como cifra principal con confianza media. Desde v42 el transcriptor no anota lecturas parciales, y una
  línea [ilegible] nunca produce principal: se relee la página a más resolución (cuenta en el tope mensual) y, si sigue
  ilegible, la sugerencia es «sin hallazgo».
- **Regla de total frente a parciales (`sug-num-3`):** la principal es la cifra que cubre el periodo de la solicitud (el
  total del año); una fila parcial (un mes, una planta) nunca lo es y va como alternativa. Sin total, «sin hallazgo»: «El
  total del periodo no se distingue en el archivo. Las cifras parciales aparecen abajo solo como referencia.», con las
  parciales de referencia, sin prellenar. «Usar esta cifra» en una parcial fija su periodo y avisa cuál pide la
  solicitud.
- **Sin `loading.tsx`** en `/admin`, `/portal` y `/portal/solicitudes/[id]`: al navegar ya no aparece el esqueleto gris.
  Es el parche de una carrera de Next 15.5.20 que solo se reprodujo en local. El encargo siguiente
  `actualizar-next-y-restaurar-loading` decide si vuelven.

**Orden seguido:** el del runbook v3; ver «Resultado» al inicio de esta sección.

### staging · release v43 · 29 de octubre de 2026 (21:01 UTC) · `96da0bb`

**Respuesta por inciso del Formato electrónico y del Excel de taxonomía.** Encargo
`docs/encargos/2026-10-28-formato-respuesta-por-inciso.md`, cerrado el 29 de octubre de 2026 con la revisión externa
v5.2 (ponderado 4.0). En `main` desde el PR #44 (`0b44c49`). Runbook: `docs/encargos/2026-10-29-runbook-v43.md`.

**Qué entra:** respuesta propia por inciso en el Formato y en el Excel (ramas de booleanos por regla, NIIF S2 16 por
efecto con tablas por plazo según 10(d), 29(e) por tipo, 29(a)(iii) por inciso, 36(e) en un solo estado); un bloque
«Objetivo N» por objetivo en NIIF S1 51 y S2 33–36, con la meta junto al nombre y 33(g) solo con valores de la lista de
la plantilla; filas de continuación del Excel, incluidas las de NIIF S1 bajo E5; campo «propósito del objetivo» en la
captura de objetivos; pregunta del cuestionario de GEI sobre cambios en el enfoque de medición (NIIF S2 29(a)(iii)).

**Migraciones** (las ejecuta Esteban con `scripts/despliegue/migrar-remoto.sh staging --aplicar`, en un `db push`):
`20261029120000_objetivo_proposito` (columna nullable `objetivos.proposito_objetivo`) y `20261029130000_cuestionario_gei`
(CHECK de `cuestionarios_respuestas.hoja` sustituido por uno más amplio). Las dos aditivas, con la barrera del auditor;
barrera 108 y 97 migraciones después. v42 funciona con las dos aplicadas, así que van antes del push.

**Sin plantilla:** la del Formato en Storage sigue siendo `217912465e5c…bad46`. **Sin cambio de catálogo:** la foto de
Cobertura después del release tiene que ser igual a la de antes.

**Resultado (runbook `docs/encargos/2026-10-29-runbook-v43.md`, v2).**
1. **Privilegios de `service_role`:** staging igual a dev: 37 tablas con los 7 privilegios, 0 distintas (comparación de
   Claude Code sobre el archivo de Esteban, antes del push).
2. **Foto «antes»** (20:58 UTC): 22 emisoras × 121 códigos, 920 solicitudes y 1,436 enlaces.
3. **Migraciones** (Esteban, `migrar-remoto.sh staging` en tres pasadas, «todo lo esperado»): las dos en un `db push`;
   97 de 97 y barrera 108.
4. **Release:** `git push heroku main` por Claude Code con autorización de Esteban por chat → **v43**, `Deploy
   96da0bb0`, 21:01:23 UTC; `web.1` arriba a las 21:01:38 UTC. Sin plantilla.
5. **`comprobar-v43.mjs --destino staging`** en verde (solo lectura, con autorización de Esteban):
   - `/login` 200;
   - 22 emisoras en la base y en la foto «antes»;
   - foto «después» igual a la «antes» (22 × 121, 920 solicitudes, 1,436 enlaces; 0 celdas de diferencia, como dice
     `esperado-cobertura-v43.json`), con los totales de las 22 emisoras cuadrados;
   - plantilla en Storage `217912465e5c…`, la de v42;
   - Formato de Empresa Demo 409, «aún no hay un documento aprobado con sus respuestas», como en v42;
   - `objetivos.proposito_objetivo` se lee (6 objetivos visibles); Excel de taxonomía de Empresa Demo 200.
6. **Logs desde el release:** 23 líneas y 4 peticiones; 0 respuestas 5xx, 0 `Error:`, 0 códigos H; máxima 1,366 ms.

Ningún documento se regenera con el release (0 aprobados en staging desde v42). En el próximo Excel de cada emisora, la
hoja «NIIF S2 33» lleva el marcador de 33(b) donde el objetivo no tiene propósito capturado, y el de 33(g) donde el tipo
no está en la lista de la plantilla.

### staging · v44 · desplegado en el release combinado del 10 de noviembre de 2026 (ver v46)

**Declaraciones del bloque 10 en el Perfil del emisor.** Encargo `docs/encargos/2026-10-29-perfil-declaraciones-alta.md`,
cerrado el 29 de octubre de 2026 como «código en main; demo pendiente de v6». En `main` desde el PR #49 (`61eb454`).
Runbook: `docs/encargos/2026-10-29-runbook-v44.md`.

**Qué entra:** sección «Efectos financieros» del Perfil del emisor, con adjuntos, que pide el criterio de cuantificación
de los efectos financieros (NIIF S2 19–21, para 21(a)) y la congruencia de los datos y supuestos con los estados
financieros (NIIF S2 B65(e)). Cada declaración entra al libro de hechos tal cual, con clave fija y dueño el bloque 10.
Llena, su requisito cuenta como cumplido; vacía, el bloque 10 lleva un faltante «Falta en el Perfil» con enlace a la
sección, y la respuesta, el marcador de CLAUDE.md §5 que nombra la sección.

**Migración** (la ejecuta Esteban con `scripts/despliegue/migrar-remoto.sh staging --aplicar`):
`20261029140000_perfil_efectos_financieros` (dos columnas nullable en `perfil_emisor` y el CHECK de
`perfil_emisor_adjuntos.seccion` sustituido por uno más amplio con `efectos`). Aditiva, con la barrera del auditor;
barrera 108 y 98 migraciones después. v43 funciona con la migración aplicada, así que va antes del push.

**Sin plantilla:** la del Formato en Storage sigue siendo `217912465e5c…bad46`. **Sin cambio de catálogo ni de
solicitudes:** la foto de Cobertura después del release tiene que ser igual a la de antes.

**Lo que verán las 22 emisoras:** dos faltantes «Falta en el Perfil» en el bloque 10 (21(a) y B65(e)) hasta que
contesten la sección. Nada se bloquea; ningún documento cambia (0 aprobados en staging).

**Resultado:** en el release combinado; ver «staging · release v44 (combinado v44+v45+v46)».

### staging · v45 · desplegado en el release combinado del 10 de noviembre de 2026 (ver v46)

**Catálogo GRI 2/3 y SASB FN-CB, libro GRI/SASB y respuestas GRI/SASB.** Encargo
`docs/encargos/2026-10-31-catalogo-gri-sasb.md` (tabla código → sección aprobada el 10 de noviembre de 2026). Runbook:
`docs/encargos/2026-11-10-runbook-v45.md`. Va después de v44, que se despliega desde `859743a`.

**Migraciones** (las ejecuta Esteban con `scripts/despliegue/migrar-remoto.sh staging --aplicar`):
`20261031120000_catalogo_marco_sasb`, `20261031130000_catalogo_gri2_gri3_fncb` y
`20261031140000_catalogo_extension_gri_literal`. Aditivas; barrera 108 y 101 migraciones después. v44 funciona con
ellas aplicadas, así que van antes del push.

**Sin plantilla.** **Cobertura:** 51 códigos nuevos sin solicitud en las 22 emisoras, la fila compuesta
`GRI 2-7 / 401-1` retirada y NIIF sin cambio (`esperado-cobertura-v45.json`). Después de la foto «después», el script de
ligado de las nueve solicitudes de demostración de Empresa Demo.

**Resultado:** en el release combinado; ver «staging · release v44 (combinado v44+v45+v46)».

### staging · release v44 (combinado v44+v45+v46) · 10 de noviembre de 2026 (11/11 03:44 UTC) · `b13998e`

El release de Heroku es **v44** y lleva el contenido de los encargos v44, v45 y v46 (los números de encargo no son los
de release). Lo que entra lo describen los registros de v44 y v45 de arriba y, en esta sección, el de v46; el resultado
está al final de esta sección.

**Un solo despliegue** (decisión de Esteban del 10/11/2026): staging pasa de v43 a `main` (`b13998e`) con las cinco
migraciones pendientes en un `db push`:
- v44: `20261029140000`;
- v45: `20261031120000`, `20261031130000` y `20261031140000`;
- v46: `20261110120000`.

Cuenta 102 de 102 y barrera 108. **Rollback** a v43, dejando las migraciones. Cobertura: el esperado de v45 (51
códigos nuevos sin solicitud, la compuesta retirada, NIIF sin cambio). Comprobaciones: `comprobar-v46.mjs`, que reúne
las de v44 y v45. Después, el ligado de las nueve solicitudes de demostración. Los registros de v44 y v45 de arriba
describen su contenido; se cierran con este.

**Declaración de cumplimiento con o sin reserva, fideicomisos en el Formato y forma de referencia.** Encargo
`docs/encargos/2026-11-10-s1-72-reserva-y-emisora.md`. Runbook: `docs/encargos/2026-11-10-runbook-v46.md`. Va después
de v45, que se despliega desde `a098c7f`.

**Migración** (la ejecuta Esteban con `scripts/despliegue/migrar-remoto.sh staging --aplicar`):
`20261110120000_reporte_declaracion_cumplimiento`. Aditiva: dos columnas nullable en `reportes` y el relleno de los
reportes de tenants `es_demo`. Barrera 108 y 102 migraciones después. v45 funciona con ella aplicada, así que va antes
del push.

**Sin plantilla ni cambio de catálogo:** la foto de Cobertura después tiene que ser igual a la de antes.

**Lo que verán los tenants reales:** sus documentos nuevos llevan el marcador de la declaración en el bloque 2 hasta
que se capture en Reportes. Ningún documento cambia (0 aprobados en staging). Los `es_demo` no cambian de texto.

**Resultado (runbook `docs/encargos/2026-11-10-runbook-v46.md`, v2; paso 5 dado por verde con salvedades por Esteban
el 10/11/2026).**
1. **Privilegios de `service_role`:** staging igual a dev: 37 tablas con los 7 privilegios.
2. **Foto «antes»** (03:40 UTC): 22 emisoras × 121 códigos, 930 solicitudes y 1,442 enlaces. **Foto de reportes**
   (`~/Downloads/v46/`), por `es_demo`, declaración y texto:
   - antes: `f|1`, `t|21` (22 reportes, sin las columnas);
   - después: `f|∅|f|1` (el reporte del tenant real, sin declaración) y `t|sin_reserva|f|21` (los 21 `es_demo` en
     «sin_reserva» y **sin texto**: staging no tiene ninguna fila en `perfil_emisor`, así que ninguno tiene denominación
     formal; consulta de solo lectura del 10/11). El relleno queda para `scripts/relleno-declaracion-demo.mjs`, con las
     denominaciones que dé Esteban.
3. **Migraciones** (Esteban, `migrar-remoto.sh staging` en tres pasadas, «todo lo esperado»): las cinco en un
   `db push`; 102 de 102 y barrera 108.
4. **Release:** `git push heroku main` por Claude Code con autorización de Esteban por chat → **v44**, `Deploy
   b13998ee`, 03:44:30 UTC; `web.1` arriba a las 03:44:41 UTC. Sin plantilla.
5. **Comprobaciones** (solo lectura, con autorización de Esteban). El `comprobar-v46.mjs` de `main` era el de antes del
   combinado (esperado de Cobertura vacío): su corrida marcó las 52 diferencias del catálogo como no previstas. Error de
   preparación de Claude Code: la versión combinada (`b01fc4a`) solo estaba en `dev/ajustes-sep26`. Se corrió esa
   versión contra staging con la misma foto «antes» (`~/Downloads/v46/comprobar-staging-combinado.txt`). En verde:
   - `/login` 200; 22 emisoras en la base y en la foto «antes»;
   - Cobertura: 22 × 172, solicitudes 930 sin cambio; 50 de las 52 diferencias, las previstas (los 51 códigos nuevos y la
     compuesta retirada); totales NIIF iguales en las 22;
   - plantilla `217912465e5c…`; Formato de Empresa Demo 409 y Excel de taxonomía 200;
   - catálogo: GRI 37 (30 y 3), FN-CB 17, NIIF 117, la compuesta retirada; libro GRI/SASB de Empresa Demo 200 con 37 GRI y
     sin hoja FN-CB;
   - las columnas del Perfil y de la declaración se leen; reporte real sin declaración; `/admin/reportes` 200.

   **Cuatro rojos, ninguno del despliegue:**
   - **GRI 2-7 y GRI 401-1 con 9 solicitudes en Grupo Carso.** La migración `20261031140000` copia los enlaces de la
     compuesta a los dos códigos nuevos, como está escrita; Grupo Carso tenía 9 solicitudes en la compuesta (enlaces
     1,442 → 1,460, 9 × 2). El esperado previó las 9 en la compuesta, no el arrastre. Defecto del esperado.
   - **Perfil, sección «Efectos financieros».** Responde 200 con la sección; los dos campos solo se pintan al abrir
     «Capturar a mano», y la comprobación los buscaba en el HTML. En dev pasaba porque su Perfil tiene datos. Defecto de
     la comprobación.
   - **Bloque 10 del reporte de Grupo Carso sin faltantes** y **21 emisoras con los dos faltantes, no 22.** Con v46, el
     bloque 10 de un tenant real sin régimen capturado queda en `sin_regimen`, sin faltantes. Es v46 funcionando; el
     esperado de 22 era de antes de v46.

   Los dos esperados se corrigen en `comprobar-v47.mjs`.
6. **Logs desde el release:** 38 líneas; 0 respuestas 5xx, 0 errores, 0 códigos H; máxima 1,351 ms. El dyno anterior
   salió con 143 (SIGTERM del release).
7. **Paso 6, ligado de las nueve solicitudes de demostración de Empresa Demo** (Esteban, L1–L4 de
   `~/Downloads/solicitudes-demo-rh/comandos.md`, después del paso 5): revisión con los 6 códigos y 12 enlaces por
   agregar; aplicado con el ref de staging, enlaces de las nueve **6 → 18** (12 nuevos, los de antes conservados);
   segunda pasada, 0 por agregar. Los enlaces de staging quedan en 1,472 (foto «antes» de v47).
8. **Paso 7:** terminal cerrada (`STAGING_DB_URL` vacía). Release cerrado el 10/11/2026.

### staging · release v45 (v47) · 10 de noviembre de 2026 (11/11 04:30 UTC) · `e21f894`

**Correcciones v6.1 y v6.2 del demo, columna G-SIB y guion del alta de O'Donnell (versión 2).** Runbook
`docs/encargos/2026-11-11-runbook-v47.md` (versión 2); comandos en `~/Downloads/v47/comandos.md`. En `main` desde los PR
#58 (`6353afc`) y #60 (`e21f894`). Qué entra: lo descrito en el runbook, más la etiqueta «Usuario trasladado de emisora»
de la bitácora y `scripts/alta/alta-cliente-real.mjs` versión 2, que no corre con el despliegue.

**Migración:** `20261111120000_perfil_banco_sistemico_global` (columna nullable en `perfil_emisor`), con la barrera del
auditor. **Sin plantilla ni cambio de catálogo.**

**Resultado.**
1. **Privilegios de `service_role`:** staging igual a dev: 37 tablas con los 7 privilegios, las mismas del combinado.
2. **Foto «antes»** (04:27 UTC, después del ligado del combinado): 22 emisoras × 172 códigos, 930 solicitudes y 1,472
   enlaces.
3. **Migración** (Esteban, `migrar-remoto.sh staging` en tres pasadas, «todo lo esperado»): 103 de 103 y barrera 108.
4. **Release:** `git push heroku main` por Claude Code con autorización de Esteban por chat → **v45**, `Deploy
   e21f894c`, 04:30:23 UTC; `web.1` arriba a las 04:30:36 UTC.
5. **`comprobar-v47.mjs --destino staging`** desde `main`, todo en verde (solo lectura, con autorización de Esteban;
   `~/Downloads/v47/comprobar-staging.txt`):
   - `/login` 200; 22 emisoras;
   - foto «después» igual a la «antes» (22 × 172, 930 solicitudes, 1,472 enlaces; `esperado-cobertura-v47.json` vacío);
   - plantilla `217912465e5c…`; Formato de Empresa Demo 409 y Excel de taxonomía 200;
   - catálogo GRI 37 (30 y 3), FN-CB 17, NIIF 117, la compuesta retirada; libro GRI/SASB 200 con 37 GRI;
   - `perfil_emisor.banco_sistemico_global` se lee; sección «Efectos financieros» 200;
   - bloque 10: 22 reportes, 1 en «sin_regimen» (Grupo Carso) sin faltantes; 21 emisoras con los dos faltantes;
   - declaración: el reporte real sin declaración; los 21 `es_demo` en «sin_reserva», sin texto (staging sin Perfiles;
     relleno pendiente de las denominaciones);
   - `/admin/reportes` 200.
6. **Logs desde el release:** 30 líneas; 0 respuestas 5xx, 0 errores, 0 códigos H; máxima 1,370 ms. El dyno anterior
   salió con 143 (SIGTERM del release).
7. **Pendiente de Esteban:** paso 5 (cierre de la terminal). Después, el alta de O'Donnell
   (`~/Downloads/odonnell-alta/comandos.md`).

### staging · alta de O'Donnell como cliente real · 10 de noviembre de 2026 (después del release v45)

Encargo `docs/encargos/2026-11-10-odonnell-alta-real.md`, Fase 2. Sin despliegue: datos escritos por Esteban con
`scripts/alta/alta-cliente-real.mjs` (versión 2, en `main` desde `e21f894`), pasos T, U, R y V en verde.
- **Mockup** `odonnell` → `odonnell-demo` / `ODND`, inactivo, sin borrar (conserva su reporte).
- **Tenant real** `odonnell` / `ODN`: `es_demo = false`, vitrina apagada, lectura y generador encendidos, carga por
  IRStrat encendida; cinco áreas; Perfil de fideicomiso (CKD ODOCK, CIB2659, forma de referencia «la Emisora», IF-RE e
  IF-EN). La denominación formal «Fideicomiso CIB/2659» queda por confirmar con O'Donnell antes del Formato 2026.
- **Usuarios:** las siete cuentas del mockup, trasladadas con sus contraseñas (decisión del 10/11/2026; consecuencias y
  transición a correos reales en el encargo §5.4 y en la bitácora de cada traslado).
- **Reportes:** 2025 con 37 solicitudes de la plantilla «con rubros», sin escena, y la declaración «con reserva» con el
  texto de la p. 41 del Formato publicado; 2026 vacío.

**Staging queda con 23 tenants: 21 de demostración y 2 reales** (Grupo Carso y O'Donnell). Toda comprobación posterior
que cuente emisoras espera 23; las que cuentan reportes reales, los de los dos.

**Precarga 2025 de O'Donnell (vía C), aplicada el mismo día.** Sin despliegue: Esteban corrió
`scripts/alta/precarga-odonnell-2025.mjs` (en `main` desde `e6e292f`) contra staging; revisar con 45 por escribir,
aplicar (45) y segunda pasada en 0. Fuentes: el Formato BMV 2025 publicado y el IAS 2025 (sha256 comprobado); cada cifra
y cada texto, literal, con su página recortada como evidencia. Escribió:
- en el Perfil, el criterio de cuantificación de 21(a);
- 9 riesgos y oportunidades con valores 2025 (el capital publicado en $0, vacío con nota);
- 6 objetivos, con las metas EDGE publicadas;
- 14 capturas en 5 solicitudes, entre ellas la plantilla con su desglose y los totales 2023 y 2024 con su año real;
- 9 extractos confirmados y 15 respuestas de cuestionario.

Quedan 23 solicitudes pendientes, nunca en cero (Alcance 1, Alcance 3 y sus categorías, capacitación y las que las
fuentes no traen). La lectura de las evidencias de la precarga quedó «omitido» (sin costo de modelo). Los eventos de la
bitácora salen como `precarga_irstrat` hasta el próximo despliegue, que trae su etiqueta. Detalle y decisiones: encargo
§5.5; observaciones a O'Donnell en `~/Downloads/odonnell-alta/precarga-2025.md`.

### staging · release v46 (v48) · 19 de noviembre de 2026 (20/11 00:30 UTC) · `daedf09`

**Catálogo IBSO (NIS A-1) y etiqueta «Precarga por IRStrat».** Encargo `docs/encargos/2026-11-17-catalogo-ibso.md`;
runbook `docs/encargos/2026-11-17-runbook-v48.md` (versión 2); comandos en `~/Downloads/v48/comandos.md`. En `main`
desde los PR #64 (`b8416e2`), #66 (`5050fab`: correcciones de las respuestas IBSO) y #68 (`daedf09`: alcance de A.3 y
A.7). Qué entra:
- el marco NIS con los 30 IBSO;
- la sección «IBSO · NIS A-1» en Cobertura;
- la hoja «IBSO» del libro GRI/SASB;
- las respuestas IBSO del generador;
- «qué recopilar» en el alta de una solicitud;
- la etiqueta de la bitácora para la precarga de O'Donnell.

**Migraciones:** `20261117120000_catalogo_marco_nis` y `20261117130000_catalogo_ibso_nis_a1`, aditivas, con la barrera
del auditor. **Sin plantilla del Formato.**

**Resultado.**
1. **Privilegios de `service_role`:** 37 tablas con los 7 privilegios, las mismas de v47.
2. **Foto «antes»** (00:26 UTC): 23 emisoras × 172 códigos, 967 solicitudes y 1,534 enlaces.
3. **Migraciones** (Esteban, `migrar-remoto.sh staging`, 00:27 UTC): pendientes == esperadas (2); aplicadas; 105 de
   105, 0 desalineadas y barrera 108; dos segundas pasadas sin pendientes. En la base, NIS A 16 · G 8 · S 6 y marcos
   activos GRI 37, NIIF 117, NIS 30 y SASB 17.
4. **Release:** `git push heroku main` por Claude Code, con autorización de Esteban por chat → **v46**, `Deploy daedf09d`,
   00:30:13 UTC.
5. **`comprobar-v48.mjs --destino staging`** (solo lectura, con autorización de Esteban): 13 de 14 bloques en verde.
   - `/login` 200; 23 emisoras;
   - foto «después» con la diferencia exactamente esperada (`esperado-cobertura-ibso.json`): los 30 IBSO nuevos, sin
     solicitudes, y ningún NIIF, GRI ni SASB con cambios (660 celdas);
   - plantilla `217912465e5c…`; Formato de Empresa Demo 409; Excel de taxonomía 200; libro con 37 GRI y la hoja
     «IBSO» al final con 30;
   - catálogo GRI 37, FN-CB 17, NIIF 117 y NIS 30 (A 16, S 6, G 8);
   - Perfil y bloque 10 como en v47 (21 emisoras con los dos faltantes);
   - declaración: el 2025 de O'Donnell «con_reserva» con su texto; los 21 `es_demo` en «sin_reserva»;
   - Cobertura (tablero e informe) con la sección IBSO; el alta de solicitud con los 30 IBSO y su «qué recopilar»;
     `/admin/reportes` 200.
   - **En rojo, «foto antes con 22 emisoras».** No fue el despliegue: la foto usaba el nombre como clave, y en staging
     hay dos «O'Donnell» (el mockup retirado y el cliente real). Uno pisaba al otro, también en v47, así que la
     comparación cubrió 22 de las 23 emisoras. Corregido en `main` `51c0621` (PR #69 y #70): la foto va por el id del
     tenant, el alta le pone «(demo)» al mockup retirado y `scripts/alta/nombre-mockup-demo.mjs` lo aplica al de
     O'Donnell.
   - **La etiqueta «Precarga por IRStrat» no se pudo ver.** Los 54 eventos `precarga_irstrat` (11/11, 05:34–05:35 UTC,
     todos del tenant real) quedan fuera de los últimos 500 que carga la bitácora del staff (891 eventos posteriores).
     Para el administrador de O'Donnell sí entran (un solo evento suyo posterior), pero no se comprobó en pantalla. En
     cola: `bitacora-filtro-servidor` (`docs/encargos/COLA.md`).
6. **Logs desde el release:** 37 líneas; 10 respuestas 200 y una 409 (el Formato); 0 respuestas 5xx, 0 códigos H, 0
   R14/R15. El dyno anterior salió con 143 (SIGTERM del release, con su `[ELIFECYCLE] Command failed`).
7. **Cierre de la terminal** (paso 5): `unset STAGING_DB_URL`, longitud 0.
8. **Ligado IBSO** (Esteban, paso 6 del runbook versión 2, desde `main` `51c0621`):
   - el mockup se llama ahora «O'Donnell (demo)», con su evento `tenant_renombrado` (revisar con 1 cambio, aplicar);
   - el conjunto «plantilla» agregó 18 enlaces en 15 renglones de la «Plantilla IAS NIIF S1/S2 (con rubros)» y 396
     enlaces en 330 solicitudes de 22 emisoras (18 por emisora; Grupo Carso no tiene esos títulos); segunda pasada en 0;
   - el conjunto «fondo-de-fondos» agregó 9 enlaces en 9 solicitudes de Empresa Demo; segunda pasada en 0;
   - la foto previa al ligado (00:47 UTC) y la posterior (00:52 UTC) pasaron de 1,534 a 1,939 enlaces con 967
     solicitudes, y la diferencia fue «exactamente la esperada» (`esperado-ligado-ibso.json`, 311 celdas): 14 IBSO en 22
     de 23 emisoras; C.4, C.6 y C.8 solo en Empresa Demo; ningún NIIF, GRI ni SASB. Los totales NIIF de las 23
     emisoras dieron ✓, con «O'Donnell» y «O'Donnell (demo)» por separado.

**`main` va por delante de lo desplegado:** `51c0621` contra `daedf09`. Solo cambian scripts y el rótulo «Cliente
renombrado» de la bitácora, que se ve como `tenant_renombrado` hasta el próximo despliegue.

### staging · las nueve solicitudes de demostración en el mockup de Fondo de Fondos · 20 de noviembre de 2026

Sin despliegue (decisión de Esteban del 19/11/2026). Las nueve solicitudes de demostración de Empresa Demo (políticas de
Fondo de Fondos) se crearon en el mockup `fondo-de-fondos`, en su reporte 2025, y no solo en Empresa Demo. Las escribió
Esteban (pasos F0–F8 de `~/Downloads/solicitudes-demo-rh/comandos.md`, todos en verde) desde `main` `c0c90dd` (PR #71
y #72), con tres scripts parametrizados por `--tenant fondo-de-fondos`:
- `solicitudes-demo-rh.mjs`: 9 solicitudes creadas, asignadas al área de RH del mockup («Capital Humano») y a su único
  usuario de área. Lo previsto: 6 enlaces NIIF, 18 recordatorios y 0 evidencias. El script exige un mockup de
  demostración activo con la lectura de evidencias encendida y con tope.
- `ligar-gri-sasb-demo-rh.mjs`: 9 enlaces GRI (6 → 15). Sin FN-CB porque Fondo de Fondos no es banco comercial (su
  industria SASB sería FN-AC, aún no en el catálogo): Inversión Responsable, Generales de Inversión y Privacidad
  quedan sin códigos GRI/SASB.
- `scripts/catalogo/ligar-ibso.mjs --conjunto fondo-de-fondos`: 9 enlaces IBSO (C.4, C.5, C.6, B.1 y C.8, como en
  Empresa Demo).

Quedan los mismos enlaces que en Empresa Demo, menos los tres FN-CB. Los dos primeros scripts viven fuera del repo, en
`~/Downloads/solicitudes-demo-rh/`. `reiniciar-demo-rh.mjs` sigue siendo solo para Empresa Demo.

### staging · los nueve PDF de Fondo de Fondos en sus solicitudes de demostración · 22 de noviembre de 2026

Sin despliegue: staging sigue en el release de v48 (`daedf09`). Esteban subió los nueve PDF de Fondo de Fondos a sus
nueve solicitudes de demostración del mockup `fondo-de-fondos` con `scripts/demo/subir-evidencias-demo-rh.mjs`. Usó los
pasos S1–S3 de `~/Downloads/solicitudes-demo-rh/comandos.md`, desde `main` `ee9b73d` (PR #73 y #74).

El script entra al portal con la cuenta del usuario de área de RH del mockup y usa la tarjeta de siempre (periodo 2025;
en solicitudes de texto el botón es «Enviar»). La lectura corre en el `after()` de `subirEvidencia` y propone el
extracto. El script no confirma, no corrige ni rechaza ninguna propuesta.

Resultado:
- 9 evidencias subidas como `usuario4@fondo-de-fondos.example` (área «Capital Humano»), una por solicitud;
- 9 lecturas terminadas, las 9 con extracto propuesto;
- 0 propuestas confirmadas;
- la segunda pasada (S3) no subió nada;
- en pantalla, la Cobertura del administrador del cliente del mockup muestra IBSO.

Las nueve propuestas quedan en espera de decisión en el paso 3 de cada solicitud.

### staging · mockup de prospecto GIS (Grupo Industrial Saltillo) · 2 de diciembre de 2026

Sin despliegue: staging sigue en el release de v48 (`daedf09`). Esteban creó el mockup `gis` con los pasos G0–G4 de
`~/Downloads/mockup-gis/comandos.md` (versión 3). El guion `~/Downloads/mockup-gis/mockup-gis.mjs` envuelve
`crear-demo-prospecto.mjs --solo gis`: revisa antes (sin escribir), pide el ref, deja la salida del script en un log 600
de `.credenciales-demo/` y verifica después. Se corrió con el script del worktree de `dev/ajustes-sep26` (`732f768`),
antes del merge a `main`.

**La entrada** (`1720fe0` y `82459a8`) es de nivel estándar: vitrina encendida y sin auditor.
- Prefijo `GIS` y denominación formal «Grupo Industrial Saltillo, S.A.B. de C.V.».
- Seis áreas, con el reparto sobre «Plantilla IAS NIIF S1/S2 (con rubros)»: Draxton 15, Cinsa 4, Capital Humano 4,
  Finanzas 4, EHS y Sustentabilidad 7 y Legal y Gobierno Corporativo 3.
- 8 cuentas: usuario1…6, jefe en Capital Humano y admin.
- La clave de cotización (GISSA) y la sede (Saltillo) quedan anotadas en la entrada; el seed no escribe el Perfil.
- El sector SASB (TR-AP y CG-HP) queda anotado y sin ligar, porque no está en el catálogo (solo FN-CB).

**Primer intento (G2, log de las 15:36 UTC).** El alta del tenant, las 6 áreas, el logo y las 8 cuentas quedaron bien. El
clonado del reporte 2025 se cortó en la solicitud 27 de 37 (Alcance 3 — Categoría 4) con `TypeError: fetch failed`. Fue
un error de red, no de datos, pero el script de entonces no registraba su causa.
- El reporte quedó con 26 de 37 solicitudes, todas en `pendiente`: Draxton 8 · Cinsa 1 · Capital Humano 4 ·
  Finanzas 4 · EHS 6 · Legal 3.
- Sin escena y sin la fila `reporte_creado_desde_plantilla` en la bitácora.
- Volver a correr no lo completaba: con el reporte ya creado, `asegurarReporte` no clonaba nada.

**Reparación.** La primera versión (`732f768`, con la que se corrió en staging) completaba **todo** reporte sin la fila
`reporte_creado_desde_plantilla`, porque esa fila se escribe después del ciclo de clonado.
- **Esa señal no sirve.** Los 19 mockups creados antes del 6/10/2026 tampoco tienen la fila, aunque su clonado terminó
  (ver «Hueco conocido de la bitácora de los mockups» más abajo; el hueco no se rellena). Lo señaló la revisión
  automática del PR #75.
- Con `732f768`, correr el script sin `--solo`, o con `--solo` sobre uno de esos 19, les habría vuelto a clonar las
  solicitudes borradas o renombradas a mano y les habría escrito la fila. **No pasó:** en staging solo se corrió
  `--solo gis`.
- **Corregido antes del merge:** la reparación solo corre con `--completar-reporte --solo <slug>`.
  - Antes de escribir nada, comprueba que el mockup y su reporte existan y que el reporte no tenga la fila. Si ya la
    tiene, se detiene sin escribir.
  - Con la reparación, clona las solicitudes de la plantilla cuyo título falta, repone los recordatorios y el mapeo que
    falten en las que ya están y escribe la fila, con `completado`, `existentes` y `clonadas` en el detalle.
  - Sin la bandera, un reporte existente no se toca, con fila o sin ella, como antes de `732f768`.
- Las fallas de red dejan su `cause` en el log, y la lista blanca de `resumir-credenciales.mjs` las muestra.
- **Probado en local:**
  - un mockup como los 19 viejos (PINFRA local sin la fila y con una solicitud borrada a mano) quedó intacto sin la
    bandera, en dos corridas (36 solicitudes, sin fila);
  - la bandera sin `--solo` se rechaza;
  - el corte de GIS reproducido (26 de 37): sin la bandera no se completa; con la bandera queda en 37, sin duplicados;
    la bandera otra vez se detiene sin escribir, y la segunda pasada queda en 0.

**Segundo intento (G2, log de las 15:47 UTC, con `732f768`) y verificación.**
- G2 dijo `reporte 2025: completado (tenía 26; 11 clonadas de "Plantilla IAS NIIF S1/S2 (con rubros)")`, con 8 cuentas
  que ya existían (contraseñas sin cambio) y 0 errores.
- La escena quedó en 12 evidencias, 5 capturas, 1 visto bueno y 1 observación. Los estados: 25 solicitado · 9 validado ·
  1 en_revision · 1 recibido · 1 observaciones.
- G3 en verde: 37 de 37, reparto 15/4/4/4/7/3, escena completa en las seis áreas, una sola fila de bitácora, y las 8
  cuentas en el JSON con contraseña.

**Excel de accesos v14** (G4): `referencia/Accesos_Demos_TRACELINE_v14.xlsx`, copiado a `~/Downloads`, ambos con
permisos 600. Tiene 22 hojas: las 21 de la v13 y la hoja «GIS» (8 cuentas), más la fila de GIS en «Ligas».
- **Se generó desde la v13 de `referencia/`, no desde la de `~/Downloads`** como decía `comandos.md`. La v13 de
  `~/Downloads` (23/11) tiene 20 vínculos rotos en la hoja «Ligas» (hallazgo de Esteban).
- La comparación previa había encontrado esas 20 celdas con el mismo texto y distinto vínculo, pero no comprobó a dónde
  apuntaban. **La v13 de `~/Downloads` no sirve de base.**

Con GIS, el registro de §10 suma 24 tenants en staging: 22 de demostración y 2 reales. No se contó en staging.

### Para el despliegue del Excel con respuestas y el Formato electrónico (encargo 2026-10-13; aplicado en v41)

- **Migraciones** (las ejecuta Esteban, en orden): `20261013120000_respuestas_datapoint`,
  `20261013130000_perfil_formato_electronico`, `20261013140000_perfil_actividad_sasb`,
  `20261013150000_perfil_metricas_industria`, `20261014120000_metricas_asociadas_origen_objetivo`. Todas aditivas y con
  la barrera del auditor.
- **Plantilla del Formato electrónico en Storage de staging:** no está en git. Se arma en la máquina de Esteban con
  `scripts/formato/preparar-plantilla.mjs` desde el formato de referencia y se sube al bucket `documentos`, ruta
  `plantillas/formato-electronico/2025/plantilla.xlsx` con `scripts/formato/subir-plantilla.mjs` (en staging la sube
  Esteban; sha256 verificado antes y después). Sin ella, el botón del Formato responde «Falta la plantilla».
- **Diferencias esperadas en el Excel de taxonomía** (para el comparador del despliegue): columna E «Respuesta» en la
  hoja «Taxonomía NIIF S1 S2» («En preparación» sin documento aprobado; sin columna con el generador apagado); hoja nueva
  «Leyenda»; con C3/C4 vigentes, «No revelado · alivio C3/C4» en el año anterior y en Alcance 3; con E5, «NIIF S1 46-50»
  con las instancias de métricas y «NIIF S1 51» solo con objetivos climáticos.
- **Word:** el índice numera las secciones de forma consecutiva; un Word aprobado que se vuelva a exportar cambia su
  numeración (no su texto).
- **Archivo nuevo:** el Formato electrónico (`Formato_electronico_NIIF_<emisora>_<ejercicio>.xlsx`), solo para staff y
  administrador del cliente.
- **Datos de cada emisora que hay que capturar** para que el Formato salga completo: los campos nuevos del Perfil, las
  métricas asociadas de sus registros de clima y el origen de sus objetivos.

### Deudas conocidas

Anotadas el 4 de octubre de 2026. No bloquean nada hoy.

> **Resueltas en v33** (5 de octubre de 2026). `service_role`: no hace falta migración; la aplicación solo
> lee tablas existentes (verificado en staging, Paso 2 del encargo) y las tablas nuevas declaran sus grants.
> `generaciones_mes_max`: se aplica desde v33 (corridas completas por emisora y mes, `lib/suplemento/acceso.ts`).

- **Los permisos de `service_role` difieren entre local y alojado.** En los
  proyectos alojados, `service_role` tiene privilegios que el stack local no le
  da con las migraciones del repo. Por ejemplo, en local no puede leer
  `evidencias`.
  - **Consecuencia:** `scripts/poblar-demo.mjs` solo corre contra proyectos
    alojados (el dev de cada persona). Por eso `npm run verify:export` necesita
    un servidor apuntado al proyecto dev; contra el stack local sale con código
    2 y lo avisa (`4ad63ba`).
  - **No se amplían permisos para emparejarlos.**
  - **A decidir en el merge de `dev/ajustes-sep26` a `main`:** si los grants
    de `service_role` que hoy da por hecho el alojado se declaran en una
    migración, para que local, dev y staging queden iguales por código y no por
    configuración de la plataforma.
- **`relleno-norma-pilar-gri-sasb`** (31 de octubre de 2026, encargo `catalogo-gri-sasb`, decisión de Esteban). En
  `datapoints_taxonomia`, `norma` (enum `S1`/`S2`) y `pilar` (los cuatro pilares NIIF) son NOT NULL y solo tienen
  sentido para NIIF. Las filas GRI llevan `norma = 'S1'` y las SASB `norma = 'S2'`, y el pilar por sección (GRI 2:
  gobernanza en 2-9 a 2-21, estrategia en lo demás; GRI 3: estrategia; temáticas GRI y SASB: métricas), como ya
  hacía la Extensión GRI desde 2026-08. Ninguna pantalla ni entregable los muestra para esos marcos: los rotulan
  `marco`, `estandar` y `edicion`. **Riesgo:** un filtro nuevo por `norma = 'S1'` o por pilar que olvide `marco =
  'NIIF'` contaría GRI o SASB como NIIF. **Salida:** hacer nullables las dos columnas para GRI y SASB (no es
  aditivo: requiere decisión) o un enum propio; hasta entonces, todo filtro de NIIF va por `marco`.
- **`sintesis-de-padres-por-regla`** (10 de noviembre de 2026, encargo registrado:
  `docs/encargos/2026-11-10-sintesis-de-padres-por-regla.md`). En el demo v6 quedan sin respuesta los padres NIIF S2
  16(b)–(d) (K91), 25(a)(i)–(v), 36(a)–(d) y 22(a)–(b). La causa: cuando los incisos ya se reparten los hechos, la
  síntesis del padre no tiene oración propia y el validador la rechaza. **Salida propuesta:** sin hechos propios, la
  síntesis sale por regla, como remisión a sus incisos (como 36(e)).
- **`correccion-puntual-de-bloque-aprobado`** (10 de noviembre de 2026, en cola, sin documento). Hoy un documento
  aprobado no admite edición: corregir una remisión o una oración obliga a abrir una versión nueva, que regenera. El
  encargo permitiría corregir una remisión o una oración de un bloque aprobado sin regenerar el documento, con versión
  nueva del bloque, bitácora y las respuestas de ese bloque al día. Primer uso: las cuatro remisiones falsas del Word v6
  (bloques 15, 30, 35 y 36; `~/Downloads/formato-v6/deudas-conocidas.md`, §3) y la lectura errónea de NIIF S2 30 en
  el bloque 6 («no se acoge a la exención por costo o esfuerzo desproporcionado»: NIIF S2 30 no es una exención; v6.1) y, en
  el bloque 4, «composición de la cartera por sector económico», que contradice la cifra capturada (por producto; v6.2).
- **K43 del demo: deuda de datos** (10 de noviembre de 2026). En `poblar-demo.mjs`, el papel de la gerencia (NIIF S2
  6(b)) y la integración con otras funciones (6(b)(ii)) salen de la misma oración («la Dirección de Crédito y Banca
  aplica los criterios climáticos en la originación»). K43 repite a 6(b)(ii) y el validador la rechaza. **Salida:**
  separar esa oración en `poblar-demo` antes del próximo libro de hechos del demo; no se cambia el validador.
- **Campo G-SIB sin pantalla** (10 de noviembre de 2026, v6.1). `perfil_emisor.banco_sistemico_global` (migración
  `20261111120000`) responde FN-CB-550a.1, pero la pantalla del Perfil no lo pide. Hoy solo lo escribe un guion
  (`poblar-demo --solo perfil` en el demo). **Salida:** un selector en la sección Identidad del Perfil, visible para
  emisoras con FN-CB.
- **`tenants.generaciones_mes_max` no se aplica.** La columna existe (§5,
  default 10), pero ningún camino del generador la consulta. Se dejó así en la
  decisión 3 del Paso 0 del encargo de captura sugerida. El tope nuevo de
  lecturas (`lecturas_mes_max`) sí se aplica en la cola de lectura. Queda
  decidir si se aplica o se retira del diseño.

### Líneas base del despliegue (regla del guion)

Vigente desde el 5 de octubre de 2026, por decisión de Esteban. Origen: la línea base del Excel de v32 vivía en
`~/despliegue-rol-auditor`, se borró con esa carpeta y la comprobación de v32.1 tuvo que quedarse en la forma
del libro (§10, v32.1).

- **Dónde.** `referencia/lineas-base/<release>/` en la copia del repositorio de quien despliega, por ejemplo
  `referencia/lineas-base/v33/`. `referencia/` está en `.gitignore`. Antes de copiar se verifica con
  `git check-ignore` (CLAUDE.md §2). No se guardan en el home, ni en el scratchpad de una sesión de Claude Code,
  ni en otra carpeta temporal.
- **Qué.**
  - Los Excel de taxonomía que compara el guion, como `<slug>.xlsx` (hoy `clepsa`, `banco-base` y `gcarso`).
  - Las instantáneas, `instantanea-antes.txt` e `instantanea-despues.txt`, cuando el release las lleva.
  - Si hay antes y después en el mismo release, van en `antes/` y `despues/`.
- **Cuánto se guardan.** No se borran al cerrar el despliegue: la línea base del release siguiente es el
  después del anterior. Contienen datos reales (Grupo Carso), por eso viven solo en `referencia/` y nunca entran
  a git ni salen de la máquina.
- **Cómo se compara.**
  - Con `scripts/ensayo/comparar-excel.mjs`, celda por celda.
  - El pie del libro lleva la fecha de generación; si la línea base es de otro día, se normaliza antes de
    comparar.
  - El registro dice qué se comparó: celdas con contenido, o forma del libro (hojas y cuadrícula).
- **La primera:** `referencia/lineas-base/v32.1/clepsa.xlsx`, descargada de staging el 5 de octubre de 2026
  tras la migración de v32.1.

### Ensayo de despliegue

Antes de un release que cambia el esquema de staging, el despliegue se ensaya
entero en una copia. El primero es el del rol auditor (encargo
`docs/encargos/2026-09-29-rol-auditor.md`, §5.1, en `hotfix/rol-auditor`).

- **Qué es.** Un proyecto Supabase aparte, `traceline-ensayo` (ref
  `ndodorukqqyzhinahmrm`), donde se restaura staging, se aplican las migraciones
  del release y se corren los e2e antes de tocar staging.
- **Lleva datos reales.** La copia trae el schema `public` con sus datos, las
  filas de `auth.users` y `auth.identities` y los metadatos de `storage.objects`
  (sin bytes). Eso incluye Grupo Carso y las cuentas reales. En ensayo rigen las
  mismas reglas que en staging: no se crean datos de demostración ni prospectos,
  no se cambia el rol de ningún usuario real, y lo que crean los e2e se hace
  sobre un mockup, nunca sobre Grupo Carso, y se borra al terminar.
- **Es temporal.** El proyecto se borra tras el despliegue que ensayó. El borrado
  lo hace una persona desde el dashboard y queda anotado en el registro del
  despliegue.
- **La copia la ejecuta una persona.** `scripts/ensayo/copiar-staging.sh` recibe
  `STAGING_DB_URL` y `ENSAYO_DB_URL` como variables de entorno de esa ejecución.
  La contraseña de staging no se escribe en ningún archivo ni pasa por Claude
  Code. El script no imprime URLs y termina comparando conteos tabla por tabla.
- **Barreras.** Ensayo **no** entra en `DEV_REFS_AUTORIZADOS`. Tiene su variable
  propia, `ENSAYO_REF` en `.env.local`, que solo lee la barrera de migraciones
  (`scripts/ensayo/migrar-ensayo.sh`). `.env.ensayo.local` lleva solo
  `ENSAYO_DB_URL`. `poblar-demo.mjs` y `crear-demo-prospecto.mjs` rechazan el ref
  de ensayo por constante, aparezca o no en alguna lista.

### Los mockups solo llevan direcciones `.example`

Regla desde el 6 de octubre de 2026: **toda cuenta de un tenant de demostración de prospecto lleva una dirección
`@<slug>.example`** (RFC 2606). Esas direcciones no reciben correo: los recordatorios, el digest y los avisos
quedan en bitácora como omitidos y no le llega nada a nadie.
- `crear-demo-prospecto.mjs` ya crea así todas sus cuentas.
- Esta regla cubre también las altas que se hagan después por el panel.

- **Lo que pasó en Bafar.** Una cuenta del área Administración y Finanzas, dada de alta por el panel el
  10/9/2026, tenía una dirección real: no de IRStrat y la única de su dominio en toda la plataforma. El 4/10
  recibió 4 recordatorios programados.
  - El 6/10 se cambió a `<mismo usuario>@bafar.example` con la API de administración (`email_confirm`, sin
    correo de confirmación), en `auth.users` y en `perfiles_usuario`.
  - Quedó en bitácora como `usuario_email_cambiado`; el `detalle` no guarda la dirección anterior, a propósito,
    porque la bitácora no se borra.
  - Bafar queda sin direcciones que no sean `.example`.
- **Excepción conocida, fuera de la regla:** Empresa Demo (`empresa-demo-sab`), que es el demo interno y no un
  mockup de prospecto. Tiene una cuenta de área (RH) con dirección `irstrat.com`, **inactiva**, dada de alta
  por el panel el 21/8/2026.
- **Cómo se comprueba.** Conteo de `perfiles_usuario` de tenants con `es_demo` cuyo `email` no termina en
  `.example`. El 6/10 da 1, la de Empresa Demo.

### Cuentas de los mockups: rotación cerrada

Decidido por Esteban el 6 de octubre de 2026: **riesgo aceptado de forma definitiva**. Las 124 cuentas de los
mockups cuyas contraseñas salieron en pantalla el 1 de octubre (encargo `2026-10-01-mockup-ainda.md`, §7) no se
rotan. La exposición fue solo en la pantalla local del custodio, y son tenants de muestra. El punto sale de los
pendientes, y la v12 del Excel de accesos queda libre para el próximo mockup.

### Hueco conocido de la bitácora de los mockups

Anotado el 6 de octubre de 2026. **No se rellena** (decisión de Esteban).

- **Qué falta.** `scripts/crear-demo-prospecto.mjs` escribía sus filas de alta con un `insert` directo en
  `bitacora`. `authenticated` no tiene INSERT sobre esa tabla desde `20260704172202_rls_politicas`, y el
  script no comprobaba el error, así que el insert fallaba en silencio. Faltan en staging:
  - `tenant_creado`;
  - `usuario_creado`;
  - `reporte_creado_desde_plantilla`.
- **Alcance.** Los **19 mockups** creados por el script, del 25 de agosto (GAV, Tratón, Fibra Inn, Afirme,
  Inmobilia) al 6 de octubre de 2026 (PINFRA), comprobado en staging: ninguno tiene `tenant_creado` ni
  `reporte_creado_desde_plantilla`.
  - El resto de su historia sí está: evidencias, capturas y cambios de estado los escriben triggers y
    funciones de la base.
  - Los `usuario_creado` que aparecen en Empresa Demo y en Bafar vienen de altas por el panel.
- **La fecha de alta de cada mockup** se lee de `tenants.created_at`, no de la bitácora.
- **Corregido** en `fix(prospectos): bitácora por fn_log_evento`: el script registra por `fn_log_evento`, como
  `logEvento()` de la aplicación, y si falla lo dice con ❌ en la salida. Probado en el stack local: 1
  `tenant_creado`, 8 `usuario_creado` y 1 `reporte_creado_desde_plantilla`, todas con el usuario de staff;
  una segunda corrida no duplica.

### Jobs del Scheduler sin variables en el comando

Regla desde el 5 de octubre de 2026; también en CLAUDE.md §6.

- **El hallazgo.** Al cerrar v33, el log de staging mostraba el `CRON_SECRET` en texto plano en la línea
  `heroku[scheduler.N] Starting process with command …`. El dyno manager escribe esa línea con las variables
  de entorno ya sustituidas. Pasaba con `$CRON_SECRET` entre comillas y también dentro de `bash -c '…'`. La
  línea `app[api]` del mismo arranque sí lo deja literal. Se comprobó solo por longitud: 64 caracteres tras el
  header frente a los 12 de `$CRON_SECRET`, sin imprimir la línea. El secreto se rotó dos veces.
- **La solución.** `scripts/cron/llamar.mjs <ruta>` lee `CRON_SECRET` y `NEXT_PUBLIC_APP_URL` de
  `process.env` dentro del dyno y hace `POST /api/<ruta>` con `x-cron-secret`. Imprime solo la ruta, el
  código HTTP y la duración. Sale con 0 si la respuesta es 2xx y con 1 si no: un código de salida no puede ser
  el HTTP.
- **Comandos de los jobs:**

  | App | Job | Comando | Frecuencia |
  |---|---|---|---|
  | `traceline-staging` | Cola de lectura | `node scripts/cron/llamar.mjs evidencias/procesar` | cada 10 min |
  | `traceline-staging` | Recordatorios | `node scripts/cron/llamar.mjs recordatorios` | diaria, 13:00 UTC |
  | `traceline-dev` | Cola de lectura | `node scripts/cron/llamar.mjs evidencias/procesar` | cada 10 min |

- **Incidente del 5 de octubre: el job de recordatorios se convirtió en el de la cola.** Staging tenía un
  solo job, el de recordatorios (`curl` diario a las 13:00 UTC). Al configurar la cola de lectura de v33, ese
  job **se editó** en vez de agregar uno nuevo: quedó como el job de la cola y los recordatorios dejaron de
  tener disparador.
  - **Cómo se encontró.** La bitácora mostraba corridas diarias a las 13:00 UTC hasta el 5/10 y ninguna el
    6/10. En los logs del 3, 4 y 5 de octubre, cada corrida es `app[api]` (arranque) → `heroku[scheduler.N]`
    → router `POST /api/recordatorios` 200, desde una IP de AWS distinta cada día (la salida normal de un
    dyno). La versión 0.17 de este documento lo daba por «sin identificar», y era un error.
  - **Efecto.** La corrida del 6 de octubre no se hizo y no se recupera (decisión de Esteban). El comando
    viejo también escribía el secreto sustituido en la línea `heroku[scheduler]`; esos secretos ya están
    rotados.
  - **Corrección.** Esteban recreó el job con «Add Job» el 6/10: `node scripts/cron/llamar.mjs
    recordatorios`, diario a las 13:00 UTC. Staging tiene ahora **dos jobs**, cola y recordatorios.
  - **Lección.** En el dashboard del Scheduler, «agregar» y «editar» solo se distinguen por el botón: editar
    un job existente reemplaza su comando sin aviso. **Antes y después de cada cambio se cuenta el número de
    jobs** y se comprueba que cada uno sigue con el comando y la frecuencia que le tocan.
- **Cómo se verifica.** Por conteo, con un extractor de lista blanca sobre `heroku logs`. La línea
  `heroku[scheduler]` del arranque no debe tener nada después de `x-cron-secret` (el comando ya no lo nombra).
  El router debe responder `POST … status=200`.

### Ambiente de pruebas en Heroku: `traceline-dev`

Decidido por Esteban el 5 de octubre de 2026, al cerrar v33: la app que se creó para el ensayo de v33 se
conserva como **ambiente de pruebas permanente**. El proyecto Supabase de ensayo (`sqpxcxewoznhpwvhxamy`) sí se
borra; lo borra Esteban.

- **Qué es.** La app de Heroku `traceline-dev` (https://traceline-dev-d4fd7a3cda04.herokuapp.com). En el repo es
  el remoto `heroku-dev`, y la rama que se le despliega va a su `main`: `git push heroku-dev <rama>:main`.
  `heroku` sigue siendo staging.
- **Propósito.** Probar en un dyno real, antes de staging, lo que en local no se ve:
  - `after()` y `maxDuration` del generador y de la cola de lectura;
  - latencias por bloque y costo medido;
  - subidas por URL firmada;
  - el job del Scheduler;
  - aislamiento multi-tenant con rechazo del servidor.

  Es el ambiente de A8. No es staging: no lleva clientes reales y no se le despliega `main` de rutina.
- **Quién despliega.** Una persona, o Claude Code con la autorización de Esteban por chat (CLAUDE.md §9 aplicado
  por analogía). Cada despliegue se anota en el registro del encargo que lo use.
- **Config vars** (por nombre; los valores solo en Heroku):

  | Variable | Para qué |
  |---|---|
  | `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` | Proyecto Supabase al que apunta: el dev de Esteban, `kmjkoxecxcujxixlxwlb`, desde el 5/10 |
  | `ANTHROPIC_API_KEY` | Llave propia de este ambiente para el generador y la lectura de evidencias; su gasto es el de las pruebas |
  | `CRON_SECRET` | Secreto del job de la cola (`x-cron-secret`); rotado tres veces el 5/10 (incidente del Paso 3 y los jobs con variables) |
  | `NEXT_PUBLIC_APP_URL` | URL propia de la app (con el hash de Heroku), para enlaces y recuperación de contraseña |
  | `NEXT_PUBLIC_APP_NAME` | Nombre visible |
  | `NEXT_PUBLIC_STAGING` | Banner de ambiente no productivo |
  | `SUPLEMENTO_PRUEBA` | `1`: muestra al staff el botón de prueba del bloque 29. Solo en este ambiente |
  | `PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD` | Que el build no descargue navegadores |

  No lleva `RESEND_API_KEY` ni `EMAIL_FROM`: desde aquí no se manda correo.
- **Add-ons.** `scheduler:standard`, con un único job, cada 10 minutos: `node scripts/cron/llamar.mjs
  evidencias/procesar`, sin variables en el comando. Lo recrea Esteban tras el cambio de base; el comando se
  probó en el dyno con `heroku run` → 200. No tiene job de recordatorios.
- **Release vigente:** v15, código `main` en `be2a3fe`.
- **Base: el dev de Esteban** (`kmjkoxecxcujxixlxwlb`), desde el 5 de octubre de 2026. Ese proyecto tiene las
  mismas migraciones y el demo poblado. Esteban cambió las tres variables de Supabase y agregó el dominio de
  `traceline-dev` en la autenticación de ese proyecto; verificado por `ref` y `role` de las llaves, sin
  imprimirlas.
  - Como el proyecto es de una sola persona (CLAUDE.md §1), lo que se pruebe aquí escribe en el dev de
    Esteban: otra persona no apunta `traceline-dev` a su propio proyecto sin acordarlo.
  - El proyecto de ensayo `sqpxcxewoznhpwvhxamy` está borrado (Esteban, 5/10).
  - `.env.ensayo.local` se sobrescribió y se borró, y `ENSAYO_REF` salió de `.env.local`.

### Antes del merge a producción (`dev/ajustes-sep26` → `main`)

Lo que hay que resolver o verificar antes de ese merge y de su despliegue. Hoy no se toca: son riesgos conocidos,
no fallos presentes.

#### 1. Orden de migraciones

Anotado el 1 de octubre de 2026 y ampliado el 5 de octubre de 2026.

> **Resuelto el 5 de octubre de 2026 por renumeración** (encargo `2026-10-05-generador-a-produccion`, Paso 1).
> - **La renumeración.** Las 26 migraciones de `dev` que staging no tenía se renombraron a `20261005120000 + n
>   minutos`, en el mismo orden y con el mismo contenido. La única excepción es la sección 5 de la corrección del
>   catálogo, que pasó a `20261005130000`.
> - **Verificación del esquema.** Una aplicación limpia en local con el orden nuevo da el mismo esquema que la
>   aplicación histórica (`pg_dump --schema-only` normalizado), sin diferencias como conjunto. La única
>   diferencia de orden es la posición física de `tenants.generaciones_mes_max`, que ahora se agrega después de
>   `vitrina_habilitada`; la aplicación lee las columnas por nombre.
> - **Historial de dev.** Se reconcilió con `scripts/despliegue/renumerar-historial.sh`, que corre
>   `migration repair` sin volver a ejecutar SQL. El proyecto de cualquier colaborador usa el mismo script.
> - **Lo de abajo es el problema como se anotó.**

- **El problema.** `dev` lleva **17 migraciones de septiembre** (`20260910120000` a `20260921120000`) que son más
  antiguas que todo lo que ya está aplicado en staging:
  - las `20260929*` de v29;
  - `20261001120000` de v30;
  - `20261001140000` de v31, si se despliega antes.

  Lo mismo pasa con `20261001130000_barrera_auditor_reparacion`, que vive solo en `dev` y queda por debajo de
  `20261001140000`.

  **Y con las ocho de captura sugerida** (`20261004120000` a `20261004160200`, mezcladas en `dev` con el PR #6):
  son más antiguas que `20261004170000_jefe_area_sube_evidencia`, que ya está en staging desde v32.1. En total,
  26 migraciones de `dev` quedan por debajo de la última de staging (decía 27; corregido en 0.14).
- **Qué falla y por qué.** `scripts/despliegue/migrar-remoto.sh` corre `supabase db push` sin `--include-all` a
  propósito, para que una migración vieja no se aplique fuera de orden sin que nadie lo decida. Así que ese
  despliegue va a fallar en la revisión.
- **Cómo se resuelve**, antes de ese merge y con un ensayo en una copia de staging:
  - **`--include-all`, deliberado.** Hay que confirmar que ninguna de las 17 dependa de algo que las `20260929*`
    cambiaron.
  - **Renumerar**: darles timestamps posteriores al último de staging. Antes hay que comprobar que ningún proyecto
    dev las tenga ya aplicadas con su número actual; el de Esteban sí las tiene.
- **Detalle:** en el encargo `docs/encargos/2026-10-01-mockup-ainda.md` §6.

#### 2. Ninguna evidencia existente en staging supera 25 MB

Anotado el 5 de octubre de 2026, al mezclar captura sugerida en `dev`.

- **Por qué.** Con la captura sugerida, el límite de 25 MB pasa a valer en tres lugares: la firma de la subida, el
  bucket `evidencias` (`20261005122300`) y la cola de lectura, que deja en «omitido» un archivo mayor.
  - La migración del bucket no toca los objetos que ya existen.
  - Antes de desplegar hay que saber si alguna emisora ya trabaja con archivos más grandes. Esas emisoras no
    podrían subir una versión nueva del mismo archivo, y conviene avisarles antes.
- **Qué se corre.** Esteban, en su terminal, con la URL de la base de staging cargada con `read -rs`. La consulta
  es de solo lectura sobre `storage.objects` y no imprime nombres de archivo ni rutas, solo conteos por emisora:
  ```sql
  select (storage.foldername(name))[1] as tenant_id,
         count(*) as evidencias_mayores_25mb,
         max((metadata->>'size')::bigint) as mayor_bytes
    from storage.objects
   where bucket_id = 'evidencias'
     and (metadata->>'size')::bigint > 26214400
   group by 1;
  ```
- **Qué se espera:** cero filas. Si hay filas, antes del merge se decide con cada emisora afectada: avisarle,
  dividir o comprimir los archivos, o subir el límite para ella. No se resuelve en silencio.

### Conflicto pendiente para el merge de `dev/ajustes-sep26`

> **Resuelto el 1 de octubre de 2026** en el merge `d3cea13`, como se decidió
> abajo. Salieron seis conflictos, no siete:
> - `taxonomia-export-button.tsx` se mezcló solo.
> - `app/admin/registros/page.tsx` sí conflictuó, solo en los imports.
> - `package.json` llevaba `jszip` en las dos secciones. Se dejó solo en
>   `dependencies`, porque la vitrina lo usa en producción y Heroku poda las
>   `devDependencies`. `pnpm-lock.yaml` se regeneró.

Las dos ramas salieron de `b71a2bf` y tocan siete archivos comunes. Seis se
resuelven leyendo el diff; el séptimo no, y conviene saberlo antes de abrirlo:

**`app/admin/cobertura/suplemento-button.tsx` es un archivo distinto en cada
rama, con el mismo nombre.** En `main` es el diálogo de descarga de la vitrina
—cliente, con `fetch` y dos opciones—; en `dev` es un enlace al semáforo del
Suplemento. Git lo reportará como «añadido en ambas» y quedarse con uno cualquiera
rompe la otra función **en silencio**, porque ambos compilan.

> **Resolución decidida:** se conservan los dos. El de la vitrina, que es el
> temporal, se renombra a **`suplemento-vitrina-button.tsx`** y el de `dev`
> mantiene el nombre `suplemento-button.tsx`, porque es el que se queda. Hay que
> actualizar el import en `page.tsx`, que en `main` apunta al de vitrina.

**`app/admin/cobertura/cobertura-view.tsx`** conflictúa en el mismo sitio por
motivos distintos: `dev` monta `<SuplementoButton reporteId={reporteId} />`
dentro de la vista, y `main` recibe un nodo `suplemento` inyectado desde el
servidor, porque decidir ahí quién lo ve exigiría mandar `es_demo` al cliente.

> **Resolución decidida:** gana el **slot de `main`** —la prop `suplemento?:
> React.ReactNode`—, que es el que respeta la frontera cliente/servidor. El
> enlace al semáforo que `dev` monta en línea pasa a inyectarse por ese mismo
> slot desde `page.tsx`, que es quien ya sabe si la emisora es de vitrina. Así
> la vista no decide quién ve qué y no hace falta mandarle `es_demo` al cliente.

Los otros cinco (`.gitignore`, `lib/bitacora.ts`, `taxonomia-export-button.tsx`,
`package.json`, `pnpm-lock.yaml`) son adiciones en sitios distintos del archivo.

---

## 11. Notificaciones por correo

Encargo `docs/encargos/2026-10-06-sistema-de-alertas.md`. Sustituye al inventario del 6 de octubre de 2026.

**Dos canales.** **Inmediato** para lo conversacional (alguien escribió o espera respuesta), disparado con `after()` desde la
acción que produjo el evento: el correo nunca frena la pantalla ni tumba el acto. **Resumen diario** para los cambios de
estado: un correo por persona a las 13:00 UTC (07:00 en México), por el job de recordatorios del Scheduler. El staff
recibe un correo combinado con secciones por emisora.

| Evento | Canal | Destinatarios | Acción de bitácora |
|---|---|---|---|
| Invitación de acceso | Inmediato | La persona invitada | `invitacion_creada` (evento de gestión) |
| Envío de solicitud (incluida la difusión: una copia por área) | Inmediato | El responsable de cada solicitud; un correo por persona con todas las suyas | `solicitud_enviada` |
| Observación | Inmediato | El responsable de la solicitud | `aviso_observacion` |
| Comentario del auditor externo | Inmediato | Admins del cliente y todo el staff activo (el staff no, en emisoras de demostración) | `aviso_comentario_auditor` |
| Respuesta a un comentario del auditor | Inmediato | El auditor que lo escribió | `aviso_respuesta_auditor` |
| Documento del Suplemento aprobado | Inmediato | Admins del cliente | `aviso_documento_aprobado` |
| Recordatorio programado («faltan N días») | Diario, el día `fecha_limite − días` | Usuarios activos del área y el responsable | `recordatorio_programado_enviado` |
| Resumen diario · pendientes de entrega y observaciones | Diario, máximo uno cada 5 días por persona | El responsable | `resumen_diario` |
| Resumen diario · validadas ayer | Diario, con novedad de ayer | El responsable y el jefe del área | `resumen_diario` |
| Resumen diario · visto bueno pendiente | Diario, si llegó evidencia ayer | El jefe del área | `resumen_diario` |
| Resumen diario · evidencias por validar | Diario, si llegó evidencia ayer | Origen `cliente`: admins del cliente. Origen `irstrat`: el staff, en su correo combinado, solo emisoras reales | `resumen_diario` |
| Resumen diario · sugerencias de captura por decidir | Diario, si hubo sugerencia nueva ayer | Usuarios y jefe del área (ítems); admins del cliente (una línea por área) | `resumen_diario` |
| Avisos inmediatos sobre el tope | Cada 10 minutos (job de la cola) | Cada destinatario con avisos retenidos, en un solo correo | `avisos_agrupados` |
| Recuperación de contraseña | Inmediato | Quien la pide | Ninguna (Supabase Auth) |

**Reglas comunes.**
- **Nunca a direcciones reservadas ni a usuarios inactivos.** `.example`, `.test` y similares, o un perfil inactivo: no se
  envía en ningún transporte y queda una fila con `modo = omitido` y el motivo. Lo cumplen los avisos nuevos, el resumen
  diario y el recordatorio programado. El envío de solicitud y la observación conservan su regla anterior: omiten las
  reservadas solo con Resend activo.
- **Bitácora sin direcciones.** Cada correo deja una fila por destinatario, con `destinatario_id`, el evento de origen y
  `modo` (`enviado` / `omitido` / `retenido` / `fallido`); según el caso, también `transporte`, `motivo`, `error` o
  `resend_id`. Los cuatro correos que ya existían dejaron de guardar la dirección (decisión 6 del encargo). Las filas
  anteriores la conservan, y las pantallas resuelven la persona por su id.
- **Tope de los inmediatos:** 20 por emisora y hora, contando los que salieron. Pasado el tope, el aviso se guarda en
  `correos_retenidos` (`modo = retenido`), y el job de 10 minutos (`/api/evidencias/procesar`) lo manda agrupado,
  «Emisora · N avisos de la última hora».
- **Resumen diario.**
  - Una sección vacía no se pinta, y un resumen sin secciones no se manda.
  - Las secciones nuevas salen solo con novedad del día anterior (México); cuando salen, listan todo lo pendiente de esa
    clase, con lo nuevo primero.
  - Es idempotente por día.
  - El interruptor «Recibir resumen diario» está en «Mi cuenta» (portal y panel), encendido por defecto. Apagarlo no
    apaga los inmediatos. El auditor no recibe resumen.
  - La regla de 5 días lee la bitácora con `fueEnviado`: `modo = enviado` en las filas nuevas y `enviado` en las anteriores.
- **Asuntos:** la emisora va al frente («Emisora · …»). El combinado del staff dice «TRACELINE · Resumen diario · N emisoras».
- **Pruebas:** con `EMAIL_TRANSPORTE=archivo`, cada correo se escribe con su HTML en `.correos-prueba/correos.jsonl`, que
  git ignora. Ese transporte no funciona con `NODE_ENV=production`.

**Deuda.** El staff de una emisora es todo el staff activo: no existe la asignación de staff a emisora (`tenant_staff`).
Se construye cuando haya más de una emisora real con auditor (decisión 1 del encargo).

## Anexo A: mapeo definitivo (bloque → datapoints)

Generado en A2 cruzando `lib/suplemento/bloques.ts` contra los **91 códigos NIIF** de
`datapoints_taxonomia` en traceline-dev. Los códigos se resolvieron uno a uno y se emiten verbatim:
el catálogo tiene espaciado irregular (`NIIF S2 6 (a)(i)` lleva espacio, `NIIF S2 6(b)` no), así que un
código tecleado a mano no empata por igualdad de cadena.

**Resultado: 63 códigos citados por los 40 bloques, los 63 presentes en el catálogo.**
Cero faltantes, cero códigos en dos bloques. `validarMapeo()` lo vuelve a comprobar en arranque.

**Catálogo partido en incisos** (migración `20261007170000_catalogo_incisos`, rama `feat/catalogo-incisos`; cierre
del Paso 5b del encargo `2026-10-06-suplemento-calidad`). Los bloques 27 y 40 citan los incisos en lugar de los
códigos agrupados: **73 códigos citados**, sobre un catálogo de 112 códigos NIIF (116 filas con las GRI). Los cuatro
códigos agrupados (`NIIF S2 25 (a)(i)a(v)`, `NIIF S1 44 (a)(i)a(v)`, `NIIF S2 36 (a)a(d)`, `NIIF S2 36 (e)(i)a(iv)`)
se quedan activos y enlazados a sus solicitudes y celdas del Excel, pero ya ningún bloque los cita. **Hoja de
taxonomía del Excel:** 18 filas más (383 → 401), una por inciso debajo de su código agrupado. Al desplegar, el
Excel de taxonomía de staging cambia en filas: es una **diferencia esperada**, no una regresión. Se midió en el ensayo
de v40 (13 de octubre de 2026): 435 celdas esperadas por emisora en CLEPSA, Banco Base y Grupo Carso, y 0 no esperadas
(`scripts/ensayo/comparar-excel-v40.mjs`). El código anterior sobre la base migrada da el Excel idéntico: el cambio
viene de la plantilla, no de los datos.

| # | Bloque | Clase | Respaldo | Tipo | Régimen | Datapoints | Tablas | Perfil |
|---|---|---|---|---|---|---|---|---|
| 1 | Carta de la Dirección | Editorial · opcional | Ninguna norma pide la carta de la Dirección. | T→E | ambos | — | — | `carta_texto`<br>`carta_firmante`<br>`carta_cargo` |
| 2 | Presentación del informe (adopción, CNBV) | Normativo | NIIF S1 72 (declaración de cumplimiento). La mención de la CNBV es regulación local. | Plantilla | ambos | — | `reportes` | `denominacion_formal`<br>`nombre_corto` |
| 3 | Bases de preparación: marco y alivios transitorios | Normativo | NIIF S1 E5–E6 (alivio «primero clima») y NIIF S2 C3–C5 (alivios del primer año). | Plantilla | **varía** | — | `reportes` | — |
| 4 | Entidad que informa, periodo y conectividad | Normativo | NIIF S1 20 y 64 (misma entidad y periodo que los estados financieros); NIIF S2 32. | Plantilla + T→E | ambos | `NIIF S2 32` | `reportes`<br>`solicitudes` | `denominacion_formal`<br>`entidad_que_informa`<br>`perimetro` |
| 5 | Conexiones y referencias cruzadas | Normativo | NIIF S1 21–24 (información conectada) y 63 (referencias cruzadas). | Plantilla | ambos | — | — | — |
| 6 | Juicios, supuestos e incertidumbres | Normativo | NIIF S1 74–79 (juicios e incertidumbre en la medición). | D→T + Tabla | **varía** | `NIIF S1 74` | `capturas_valor` | — |
| 7 | Materialidad: contexto y proceso | Editorial · recomendado | Contexto que la emisora suele querer: S1 17–18 pide aplicar la materialidad, no describir el proceso. | T→E | **varía** | — | — | `proceso_materialidad` |
| 8 | Horizontes temporales | Normativo | NIIF S2 10(d) (horizontes de corto, mediano y largo plazo). | Tabla | ambos | `NIIF S2 10(d)` (desde el 8 de octubre de 2026; antes en el 21) | — | `horizontes` |
| 9 | Evaluación y priorización de riesgos | Normativo | NIIF S2 25(a)(ii)–(iv) (evaluación y priorización); se solapa con el 27. | D→T + Tabla | ambos | — | `registros_clima` | `matriz_riesgos` |
| 10 | Resumen de efectos financieros actuales y previstos | Normativo | NIIF S2 15–16 (efectos financieros actuales y previstos) y 21(a) (por qué no hay información cuantitativa). | D→T | **varía** | `NIIF S2 16(a)`<br>`NIIF S2 16(b)`<br>`NIIF S2 16(c)(i)(ii)`<br>`NIIF S2 16(d)`<br>`NIIF S2 21(a)` | `capturas_valor` | — |
| 11 | Nuestra historia (línea de tiempo) | Editorial · opcional | Contexto de la emisora; no lo exige ningún párrafo. | Tabla + T→E | ambos | — | — | `hitos_corporativos` |
| 12 | Modelo de negocio y cadena de valor | Editorial · opcional | La norma pide los efectos sobre el modelo de negocio y la cadena de valor (bloque 13), no describirlos. | T→E | ambos | — | — | `modelo_negocio`<br>`cadena_valor` |
| 13 | Efectos sobre el modelo de negocio y la cadena de valor | Normativo | NIIF S2 13 (efectos sobre el modelo de negocio y la cadena de valor). | D→T | ambos | `NIIF S2 13(a)`<br>`NIIF S2 13(b)` | `registros_clima` | — |
| 14 | Introducción a la sección | Editorial · opcional | Texto de paso entre secciones. | Plantilla | ambos | — | — | — |
| 15 | Roles y responsabilidades del órgano de gobierno | Normativo | NIIF S2 6(a), (a)(i)–(ii). | D→T | ambos | `NIIF S2 6 (a)`<br>`NIIF S2 6 (a)(i)`<br>`NIIF S2 6 (a)(ii)` | — | — |
| 16 | Supervisión de la estrategia, objetivos y remuneración | Normativo | NIIF S2 6(a)(iii)–(v). | D→T | ambos | `NIIF S2 6 (a)(iii)`<br>`NIIF S2 6 (a)(iv)`<br>`NIIF S2 6 (a)(v)` | — | — |
| 17 | Papel de la gerencia y controles | Normativo | NIIF S2 6(b). | D→T | ambos | `NIIF S2 6(b)`<br>`NIIF S2 6(b)(i)`<br>`NIIF S2 6(b)(ii)` | — | — |
| 18 | Estructura de gobierno corporativo y organigrama | Editorial · recomendado | Complementa a 15–17: S2 6 pide identificar al órgano y su papel, no el organigrama. | T→E + imagen | ambos | — | — | `gobierno_texto`<br>`organigrama_path` |
| 19 | Trayectoria en sostenibilidad y clima | Editorial · opcional | Contexto de la emisora; no lo exige ningún párrafo. | Tabla + T→E | ambos | — | — | `hitos_sostenibilidad` |
| 20 | Contexto estratégico | Editorial · opcional | S2 9 es el objetivo de la sección de estrategia, no un requisito de revelación. | D→T | ambos | — | — | `horizontes` |
| 21 | Riesgos climáticos prioritarios | Normativo | NIIF S2 10. | D→T + Tabla | ambos | `NIIF S2 10(a), (b)y(c)` | `registros_clima` | `matriz_riesgos` |
| 22 | Cambios en modelo de negocio y asignación de recursos | Normativo | NIIF S2 14(a)(i)–(ii). | D→T | ambos | `NIIF S2 14(a)(i)`<br>`NIIF S2 14(a)(ii)` | — | — |
| 23 | Esfuerzos directos e indirectos de reducción y adaptación | Normativo | NIIF S2 14(a)(iii). | D→T | ambos | `NIIF S2 14(a)(iii)` | — | — |
| 24 | Oportunidades y cómo prevé alcanzar objetivos | Normativo | NIIF S2 10(a) y 14(a)(v). Se solapa con 21 y 25: fusión anotada como deuda de estructura. | D→T | ambos | — | `registros_clima`<br>`objetivos` | — |
| 25 | Recursos asignados y progreso de planes | Normativo | NIIF S2 14(a)(v), 14(b) y 14(c). | D→T | ambos | `NIIF S2 14(a)(v)`<br>`NIIF S2 14(b)`<br>`NIIF S2 14(c)` | — | — |
| 26 | Resiliencia de la estrategia y análisis de escenarios | Normativo | NIIF S2 22. | D→T | ambos | `NIIF S2 22(a)(i)`<br>`NIIF S2 22(a)(ii)`<br>`NIIF S2 22(a)(iii)`<br>`NIIF S2 22(b)(i)`<br>`NIIF S2 22(b)(ii)`<br>`NIIF S2 22(b)(iii)` | `cuestionarios_respuestas` | — |
| 27 | Gestión y mitigación de riesgos y oportunidades | Normativo | NIIF S2 25. | D→T | ambos | `NIIF S2 25 (a)(i)`<br>`NIIF S2 25 (a)(ii)`<br>`NIIF S2 25 (a)(iii)`<br>`NIIF S2 25 (a)(iv)`<br>`NIIF S2 25 (a)(v)`<br>`NIIF S2 25 (a)(vi)`<br>`NIIF S2 25 (b)`<br>`NIIF S2 25 (c)` | — | — |
| 28 | Plan de transición | Normativo | NIIF S2 14(a)(iv). | D→T | ambos | `NIIF S2 14(a)(iv)` | — | — |
| 29 | Emisiones GEI Alcance 1 y 2 (+ Alcance 3 según régimen) | Normativo | NIIF S2 29(a)(i). | Tabla + D→T | **varía** | `NIIF S2 29 (a)(i)`<br>`NIIF S2 EI14 a E18`<br>`NIIF S2 EI19 a EI24` | `capturas_valor`<br>`reportes` | — |
| 30 | Método de medición, datos de entrada y C5 | Normativo | NIIF S2 29(a)(ii)–(iii). | D→T | **varía** | `NIIF S2 29 (a)(ii)`<br>`NIIF S2 29 (a)(iii)` | — | — |
| 31 | Razones del enfoque y desagregación | Normativo | NIIF S2 29(a)(iv). | D→T | ambos | `NIIF S2 29 (a)(iv) EI5` | — | — |
| 32 | Alcance 2 por ubicación e instrumentos contractuales | Normativo | NIIF S2 29(a)(v). | D→T | ambos | `NIIF S2 29 (a)(v)` | — | — |
| 33 | Emisiones financiadas | Normativo | NIIF S2 29(a)(vi). | D→T | ambos | `NIIF S2 29 (a)(vi)(1)`<br>`NIIF S2 29 (a)(vi)(1) EI12`<br>`NIIF S2 29 (a)(vi)(2)` | — | — |
| 34 | Riesgos de transición: concentración, exposición y capital | Normativo | NIIF S2 29(b), B64–B65 (riesgos de transición). | Tabla + D→T | **varía** | `NIIF S2 29 (b)`<br>`NIIF S2 29 (b) · B65 (b)`<br>`NIIF S2 29 (b) · B65 (c)` | `registros_clima_valores` | — |
| 35 | Riesgos físicos: exposición y gráfica | Normativo | NIIF S2 29(c), B64–B65 (riesgos físicos). | Tabla + D→T | **varía** | `NIIF S2 29 (c)`<br>`NIIF S2 29 (c) · B65 (b)`<br>`NIIF S2 29 (c) · B65 (c)` | `registros_clima_valores` | — |
| 36 | Oportunidades: alineación y capital | Normativo | NIIF S2 29(d) y (e). | Tabla + D→T | **varía** | `NIIF S2 29 (d)`<br>`NIIF S2 29 (d) · B65 (b)`<br>`NIIF S2 29 (d) · B65 (c)`<br>`NIIF S2 29 (e)` | `registros_clima_valores` | — |
| 37 | Precio interno del carbono y remuneración vinculada | Normativo | NIIF S2 29(f) y (g). | D→T | ambos | `NIIF S2 29 (f) (i) y (ii)`<br>`NIIF S2 29 (g) (i) y (ii)` | — | — |
| 38 | Objetivos climáticos (atributos por objetivo) | Normativo | NIIF S2 33. | Tabla | **varía** | `NIIF S2 33` | `objetivos` | — |
| 39 | Enfoque para establecer y revisar objetivos; resultados | Normativo | NIIF S2 34–35. | Tabla + D→T | **varía** | `NIIF S2 34`<br>`NIIF S2 35` | `objetivos_detalle` | — |
| 40 | Objetivo de emisiones GEI | Normativo | NIIF S2 36. | Tabla + D→T | **varía** | `NIIF S2 36 (a)`<br>`NIIF S2 36 (b)`<br>`NIIF S2 36 (c)`<br>`NIIF S2 36 (d)`<br>`NIIF S2 36 (e)(i)`<br>`NIIF S2 36 (e)(ii)`<br>`NIIF S2 36 (e)(iii)`<br>`NIIF S2 36 (e)(iv)` | `objetivos_detalle`<br>`cuestionarios_respuestas` | — |

**Clases (encargo `2026-10-06-suplemento-calidad`, aprobada por el asesor el 6/10/2026; Esteban la confirma con
Manuel).**
- **Normativo:** 32 bloques. Lo exige un párrafo de NIIF S1 o S2 (columna «Respaldo») y siempre va.
- **Editorial · recomendado:** 7 y 18. Lo encienden por defecto.
- **Editorial · opcional:** 1, 11, 12, 14, 19 y 20. Lo apagan por defecto.

La selección se guarda en el documento (`documentos_generados.editoriales_incluidos`). Un editorial no seleccionado
no se genera, no va en el índice ni en el Word, y no cuenta en el semáforo. La clasificación vive en
`lib/suplemento/bloques.ts`. Si Manuel cambia los casos 2, 7 o 24, se ajusta ahí sin tocar el mecanismo.

**Deuda de estructura:** el 24 se solapa con el 21 y el 25 y podría fundirse con ellos.

**Códigos corregidos del catálogo:** 29(b) son los riesgos de transición (bloque 34) y 29(c) los físicos (bloque 35).
`NIIF S2 30` ya no está en el bloque 34: es la exención por costo o esfuerzo para 29(b)–(d), no un requisito de
revelación. Por eso la declaración del demo «no se acoge a la exención», ligada a S2 30, deja de salir en el
documento.

### A.1 · Bloques sin datapoints (14 de 40)

No es una laguna: es el ~30 % institucional de §2. Su fuente es el perfil del emisor o una plantilla,
y sin perfil capturado el generador los marca como pendientes en vez de redactarlos.

| # | Bloque | De dónde sale |
|---|---|---|
| 1 | Carta de la Dirección | `carta_texto`, `carta_firmante`, `carta_cargo` |
| 2 | Presentación del informe (adopción, CNBV) | `denominacion_formal`, `nombre_corto` |
| 3 | Bases de preparación: marco y alivios transitorios | `reportes` |
| 5 | Conexiones y referencias cruzadas | texto fijo |
| 7 | Materialidad: contexto y proceso | `proceso_materialidad` |
| 8 | Horizontes temporales | `horizontes` |
| 9 | Evaluación y priorización de riesgos | `matriz_riesgos` |
| 11 | Nuestra historia (línea de tiempo) | `hitos_corporativos` |
| 12 | Modelo de negocio y cadena de valor | `modelo_negocio`, `cadena_valor` |
| 14 | Introducción a la sección | texto fijo |
| 18 | Estructura de gobierno corporativo y organigrama | `gobierno_texto`, `organigrama_path` |
| 19 | Trayectoria en sostenibilidad y clima | `hitos_sostenibilidad` |
| 20 | Contexto estratégico | `horizontes` |
| 24 | Oportunidades y cómo prevé alcanzar objetivos | `registros_clima`, `objetivos` |

### A.2 · Códigos del catálogo sin bloque (28 de 91)

Tampoco es una laguna, y conviene decir por qué: **los 28 son de NIIF S1 general**. Con el alivio
**E5 ("primero clima") el primer año solo se informa de clima**, así que estos datapoints no tienen
bloque en el régimen que la Fase A implementa. Entran en años subsecuentes, cuando E5 deja de aplicar
(§3.1) — y ahí es donde los bloques 6, 7 y 10 se amplían. Ninguno queda huérfano por descuido.

```
  IFRS S1 2023-06-26 40 a
  NIIF S1 27(a)
  NIIF S1 27(a)(i)
  NIIF S1 27(a)(ii)
  NIIF S1 27(a)(iii)
  NIIF S1 27(a)(iv)
  NIIF S1 27(a)(v)
  NIIF S1 27(b)
  NIIF S1 27(b)(i)
  NIIF S1 30(a)y(b)
  NIIF S1 30(c)
  NIIF S1 32(a)
  NIIF S1 32(b)
  NIIF S1 33(a)
  NIIF S1 33(b)
  NIIF S1 33(c)
  NIIF S1 35(a)
  NIIF S1 35(b)
  NIIF S1 35(c)(i)(ii)
  NIIF S1 35(d)
  NIIF S1 41
  NIIF S1 44 (a)(i)a(v)
  NIIF S1 44 (a)(i)
  NIIF S1 44 (a)(ii)
  NIIF S1 44 (a)(iii)
  NIIF S1 44 (a)(iv)
  NIIF S1 44 (a)(v)
  NIIF S1 44 (a)(vi)
  NIIF S1 44 (b)
  NIIF S1 44 (c)
  NIIF S1 46 a 50
  NIIF S1 51
  NIIF S1 72
```

De NIIF S2 queda uno sin bloque desde la clasificación del 6/10/2026: `NIIF S2 30` (la exención por costo o esfuerzo, ver arriba). Dos que la primera pasada había dejado fuera se
reasignaron al detectarlo: `NIIF S2 30` (cantidad y porcentaje de activos vulnerables a riesgos de
transición) al bloque 34, y `NIIF S2 32` (tipo de sector en que participa) al bloque 4.
