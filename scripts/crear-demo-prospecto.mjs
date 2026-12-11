#!/usr/bin/env node
// =============================================================================
// Tenants de DEMOSTRACIÓN para prospectos — mockups comerciales.
//
// Monta, dentro de la plataforma, cómo se vería el proceso de recabado de un
// prospecto: su nombre y su logo REALES, y datos ILUSTRATIVOS. Es para una
// reunión comercial, no para operar.
//
// La regla que gobierna todo el script:
//
//   EL NOMBRE Y EL LOGO SON DEL PROSPECTO. LOS DATOS, NUNCA.
//
// Por eso cada tenant nace con `es_demo = true`, que es lo que enciende la franja
// "Entorno de demostración — datos ilustrativos" en sus sesiones y el pie [DEMO]
// en su Excel de taxonomía. Y por eso las cifras son redondas y cada captura dice
// en su justificación que no corresponde a información del prospecto: si alguien
// abre la plataforma sin contexto, el propio dato lo desmiente.
//
// NO INVENTA MAQUINARIA. Usa la que ya existe:
//   · el alta de cliente de /admin/clientes (tenant + áreas + logo al bucket)
//   · el clonado de reporte desde plantilla (con sus rubros y recordatorios)
//   · el alta de usuarios de /admin/usuarios
//   · la carga de evidencia del portal, con la sesión del usuario del área
//   · el visto bueno del jefe de área, con la sesión del jefe
//   · la observación y la validación del staff, por la regla de origen
//
// Lo único que se hace "por debajo" es poner las solicitudes en `solicitado`
// (enviarlas por el botón exige un correo entregable, y estas cuentas son
// @example: el envío se omite a propósito y el estado no avanza) y crear las
// cuentas en auth, que también en la aplicación pasa por service_role.
//
// Uso:
//   node scripts/crear-demo-prospecto.mjs                  # todos, idempotente
//   node scripts/crear-demo-prospecto.mjs --solo gav       # uno
//   node scripts/crear-demo-prospecto.mjs --rehacer        # borra y reconstruye
//   node scripts/crear-demo-prospecto.mjs --limpiar        # solo borra
//   node scripts/crear-demo-prospecto.mjs --solo gis --completar-reporte
//                                                          # completa un clonado interrumpido (asegurarReporte)
//   DEMO_TARGET_OK=1 node scripts/... --rehacer            # requerido si NO es local
//
// IDEMPOTENCIA: por default NO destruye nada. Completa lo que falte y deja en
// paz lo que ya está —incluidas las contraseñas, que no se pueden volver a leer—.
// Con `--rehacer` sí borra y reconstruye, y entonces las credenciales son nuevas.
// =============================================================================
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import crypto from "node:crypto";
import { execFileSync } from "node:child_process";
import { createClient } from "@supabase/supabase-js";
import { createServerClient } from "@supabase/ssr";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

// -----------------------------------------------------------------------------
// Configuración: los prospectos
// -----------------------------------------------------------------------------
// `areas` es el catálogo del cliente (el orden es el del selector).
// `mapa` traduce el área de la PLANTILLA al área de este cliente: la plantilla
// habla de RH/Operaciones/Finanzas/Gobierno Corporativo/Dirección, y cada
// prospecto organiza el trabajo a su manera.
// `mueve` reasigna solicitudes concretas por título. Existe para que ninguna área
// del catálogo quede vacía: un área sin una sola solicitud, en un mockup, se lee
// como un defecto de la plataforma y no como una decisión.
// `denominacion_formal`: la razón social completa del prospecto (p. ej. «…, S.A.B. de C.V.»), tal como la confirme
// Esteban. Vacía hasta entonces: no se deduce del nombre comercial (CLAUDE.md §5, cero dato inventado). La lee
// scripts/relleno-declaracion-demo.mjs para el Perfil del tenant y la oración de la declaración de cumplimiento; este
// script no la usa.
const PROSPECTOS = [
  {
    slug: "gav",
    nombre: "Grupo Acosta Verde",
    denominacion_formal: "",
    prefijo: "GAV",
    logo: "gav.png",
    areas: [
      "Operación de Plazas",
      "Desarrollo y Construcción",
      "Administración y Finanzas",
      "Capital Humano",
      "Sostenibilidad",
    ],
    mapa: {
      RH: "Capital Humano",
      Operaciones: "Operación de Plazas",
      Finanzas: "Administración y Finanzas",
      "Gobierno Corporativo": "Sostenibilidad",
      Dirección: "Sostenibilidad",
    },
    mueve: [
      { re: /Riesgos físicos climáticos/i, area: "Desarrollo y Construcción" },
      { re: /Inversiones y gastos ambientales/i, area: "Desarrollo y Construcción" },
      { re: /Categoría 2-Bienes de capital/i, area: "Desarrollo y Construcción" },
    ],
  },
  {
    slug: "traton-fs",
    nombre: "TRATON Financial Services México",
    denominacion_formal: "",
    prefijo: "TFS",
    logo: "traton-fs.png",
    areas: [
      "Riesgos",
      "Crédito y Operaciones",
      "Capital Humano",
      "Administración y Finanzas",
      "Cumplimiento",
    ],
    mapa: {
      RH: "Capital Humano",
      Operaciones: "Crédito y Operaciones",
      Finanzas: "Administración y Finanzas",
      "Gobierno Corporativo": "Cumplimiento",
      Dirección: "Riesgos",
    },
    mueve: [
      { re: /Riesgos físicos climáticos/i, area: "Riesgos" },
      { re: /Efectos financieros de riesgos climáticos/i, area: "Riesgos" },
      { re: /Política de derechos humanos/i, area: "Cumplimiento" },
      // En una financiera la categoría material de Alcance 3 es la cartera.
      { re: /Categoría 15-Inversiones/i, area: "Riesgos" },
    ],
  },
  {
    slug: "fibra-inn",
    nombre: "Fibra Inn",
    denominacion_formal: "",
    prefijo: "FINN",
    logo: "fibra-inn.png",
    areas: [
      "Operación Hotelera",
      "Desarrollo y Mantenimiento",
      "Administración y Finanzas",
      "Capital Humano",
      "Sostenibilidad",
    ],
    mapa: {
      RH: "Capital Humano",
      Operaciones: "Operación Hotelera",
      Finanzas: "Administración y Finanzas",
      "Gobierno Corporativo": "Sostenibilidad",
      Dirección: "Sostenibilidad",
    },
    mueve: [
      // En una fibra hotelera el efecto financiero del clima lo lleva el área que
      // responde por el valor de los inmuebles y los seguros.
      { re: /Efectos financieros de riesgos climáticos/i, area: "Administración y Finanzas" },
      // "Uso de los productos/servicios" en un hotel es la estancia: la operación.
      { re: /productos\/servicios sostenibles/i, area: "Operación Hotelera" },
      { re: /Categoría 11-Uso de los productos vendidos/i, area: "Operación Hotelera" },
      // El riesgo físico y el capex de los inmuebles son de quien los construye y
      // los mantiene. Sin esto, "Desarrollo y Mantenimiento" quedaría sin una sola
      // entrega y en un mockup eso se lee como un área que nadie usa.
      { re: /Riesgos físicos climáticos/i, area: "Desarrollo y Mantenimiento" },
      { re: /Inversiones y gastos ambientales/i, area: "Desarrollo y Mantenimiento" },
      { re: /Categoría 2-Bienes de capital/i, area: "Desarrollo y Mantenimiento" },
    ],
  },
  {
    slug: "afirme",
    nombre: "Afirme",
    denominacion_formal: "",
    prefijo: "AFR",
    logo: "afirme.png",
    areas: [
      "Riesgos",
      "Banca y Operaciones",
      "Cumplimiento",
      "Capital Humano",
      "Administración y Finanzas",
    ],
    mapa: {
      RH: "Capital Humano",
      Operaciones: "Banca y Operaciones",
      Finanzas: "Administración y Finanzas",
      "Gobierno Corporativo": "Cumplimiento",
      Dirección: "Riesgos",
    },
    // Mismo criterio de materialidad que TRATON, por ser grupo financiero: lo
    // material no es la huella de las oficinas, es la cartera y el balance.
    mueve: [
      { re: /Categoría 15-Inversiones/i, area: "Riesgos" },
      { re: /Efectos financieros de riesgos climáticos/i, area: "Riesgos" },
      { re: /Riesgos físicos climáticos/i, area: "Riesgos" },
      { re: /Política de derechos humanos/i, area: "Cumplimiento" },
    ],
  },
  {
    slug: "inmobilia",
    nombre: "Inmobilia",
    denominacion_formal: "",
    prefijo: "INM",
    logo: "inmobilia.png",
    areas: [
      "Desarrollo y Proyectos",
      "Construcción",
      "Comercialización",
      "Capital Humano",
      "Finanzas",
    ],
    mapa: {
      RH: "Capital Humano",
      Operaciones: "Construcción",
      Finanzas: "Finanzas",
      "Gobierno Corporativo": "Desarrollo y Proyectos",
      Dirección: "Desarrollo y Proyectos",
    },
    mueve: [
      { re: /Riesgos físicos climáticos/i, area: "Desarrollo y Proyectos" },
      { re: /productos\/servicios sostenibles/i, area: "Comercialización" },
      { re: /Categoría 11-Uso de los productos vendidos/i, area: "Comercialización" },
    ],
  },
  {
    slug: "bafar",
    nombre: "Grupo Bafar",
    denominacion_formal: "",
    prefijo: "BFR",
    logo: "bafar.png",
    areas: [
      "Producción y Plantas",
      "Cadena de Suministro y Logística",
      "Comercial",
      "Capital Humano",
      "Administración y Finanzas",
    ],
    mapa: {
      RH: "Capital Humano",
      Operaciones: "Producción y Plantas",
      Finanzas: "Administración y Finanzas",
      // No hay área de sostenibilidad ni de gobierno en el catálogo: en un grupo
      // agroindustrial de control familiar el expediente del Consejo y el plan
      // de transición los arma la dirección de administración.
      "Gobierno Corporativo": "Administración y Finanzas",
      Dirección: "Administración y Finanzas",
    },
    // El riesgo físico climático, el capex ambiental y la Categoría 2-Bienes de
    // capital ya caen en Producción y Plantas por el `mapa` (son Operaciones y
    // Finanzas en la plantilla), salvo el capex, que vive en Finanzas y sí hay
    // que moverlo: en una agroindustria la inversión ambiental es la planta.
    mueve: [
      { re: /Inversiones y gastos ambientales/i, area: "Producción y Plantas" },
      // Lo que se vende: el ingreso sostenible y el uso del producto son del área
      // que pone el producto en el anaquel, no de la planta.
      { re: /productos\/servicios sostenibles/i, area: "Comercial" },
      { re: /Categoría 11-Uso de los productos vendidos/i, area: "Comercial" },
      // En una agroindustria el Alcance 3 lo domina lo que se compra —grano,
      // ganado— y la cadena de frío que lo mueve. Ese inventario lo arma
      // abastecimiento, y es lo que le da movimiento a su área.
      { re: /Alcance 3 — total/i, area: "Cadena de Suministro y Logística" },
      { re: /Categoría 1-Bienes y servicios adquiridos/i, area: "Cadena de Suministro y Logística" },
      { re: /Transporte y distribución/i, area: "Cadena de Suministro y Logística" },
    ],
  },
  {
    slug: "gcc",
    nombre: "GCC",
    denominacion_formal: "",
    prefijo: "GCC",
    logo: "gcc.png",
    areas: [
      "Operaciones y Plantas",
      "Técnica y Medio Ambiente",
      "Comercial y Logística",
      "Capital Humano",
      "Administración y Finanzas",
    ],
    mapa: {
      RH: "Capital Humano",
      Operaciones: "Operaciones y Plantas",
      Finanzas: "Administración y Finanzas",
      // En una cementera la función de sostenibilidad cuelga de la dirección
      // técnica: es quien redacta el expediente del Consejo y quien firma el
      // plan de transición y los escenarios climáticos.
      "Gobierno Corporativo": "Técnica y Medio Ambiente",
      Dirección: "Técnica y Medio Ambiente",
    },
    // Es el giro de mayor intensidad de carbono del portafolio de mockups, y por
    // eso el reparto importa: los GEI, la energía y el riesgo físico se quedan en
    // el área operativa —que es donde de verdad viven en una cementera, con el
    // horno— y ahí es donde caen las validadas de la escena.
    mueve: [
      // El capex ambiental es de planta (filtros, quemadores, coprocesamiento),
      // aunque la plantilla lo pida por Finanzas.
      { re: /Inversiones y gastos ambientales/i, area: "Operaciones y Plantas" },
      // El resto de lo ambiental —agua y residuos— es del área técnica, que es
      // la que responde por la licencia ambiental de cada planta.
      { re: /Consumo de agua/i, area: "Técnica y Medio Ambiente" },
      { re: /disposición de residuos/i, area: "Técnica y Medio Ambiente" },
      // El cemento se vende a granel y se mueve por tren y por camión: el uso del
      // producto y el transporte son de la misma área comercial y logística.
      { re: /productos\/servicios sostenibles/i, area: "Comercial y Logística" },
      { re: /Categoría 11-Uso de los productos vendidos/i, area: "Comercial y Logística" },
      { re: /Transporte y distribución/i, area: "Comercial y Logística" },
    ],
  },
  {
    slug: "cadu",
    nombre: "CADU Inmobiliaria",
    denominacion_formal: "",
    prefijo: "CADU",
    logo: "cadu.png",
    areas: [
      "Desarrollo y Construcción",
      "Diseño y Urbanismo",
      "Comercialización",
      "Capital Humano",
      "Administración y Finanzas",
    ],
    mapa: {
      RH: "Capital Humano",
      Operaciones: "Desarrollo y Construcción",
      Finanzas: "Administración y Finanzas",
      // En una desarrolladora de vivienda la sostenibilidad se decide en el
      // tablero: certificación, eficiencia y densidad se resuelven cuando se
      // dibuja el conjunto, no cuando se vende. Por eso el expediente del
      // Consejo y el plan de transición cuelgan de Diseño y Urbanismo.
      "Gobierno Corporativo": "Diseño y Urbanismo",
      Dirección: "Diseño y Urbanismo",
    },
    // El riesgo físico climático y la Categoría 2-Bienes de capital ya caen en
    // Desarrollo y Construcción por el `mapa`; el capex ambiental vive en
    // Finanzas en la plantilla y sí hay que moverlo: en una vivienda la
    // inversión ambiental es la obra.
    mueve: [
      { re: /Inversiones y gastos ambientales/i, area: "Desarrollo y Construcción" },
      // "Uso de los productos vendidos" en vivienda es la casa habitada, y el
      // ingreso sostenible es lo que se vende como tal: los dos son del área
      // que la coloca, no de la que la construye.
      { re: /productos\/servicios sostenibles/i, area: "Comercialización" },
      { re: /Categoría 11-Uso de los productos vendidos/i, area: "Comercialización" },
    ],
  },
  {
    slug: "planigrupo",
    nombre: "Planigrupo",
    denominacion_formal: "",
    prefijo: "PLG",
    // Pasa a cliente real (encargo planigrupo-alta-real, diciembre de 2026). Mientras su slug sea de demostración el
    // script lo atiende (así se crea usuario6 de Legal antes del alta); en cuanto el slug es de un cliente real
    // (es_demo = false), queda como `retirado` y no se toca, ni con --solo.
    alta_real: "cliente real desde diciembre de 2026",
    logo: "planigrupo.png",
    areas: [
      "Operación de Centros Comerciales",
      "Desarrollo y Construcción",
      "Comercialización",
      "Capital Humano",
      "Administración y Finanzas",
      // Al final para que su cuenta sea usuario6 y las cinco anteriores no cambien (decisión de Esteban del 11/12/2026):
      // las cinco solicitudes de políticas del reporte real son de esta área.
      "Legal y Gobierno Corporativo",
    ],
    mapa: {
      RH: "Capital Humano",
      Operaciones: "Operación de Centros Comerciales",
      Finanzas: "Administración y Finanzas",
      // No hay área de sostenibilidad en el catálogo: el expediente del Consejo
      // y el plan de transición los arma la dirección corporativa, que es la
      // que reporta al órgano de gobierno.
      "Gobierno Corporativo": "Administración y Finanzas",
      Dirección: "Administración y Finanzas",
    },
    // Mismo criterio que GAV, que también opera plazas: la huella de la
    // operación —energía y GEI de los centros— es de quien los opera, pero el
    // riesgo físico y lo que se invierte en el inmueble son de quien lo levanta.
    mueve: [
      { re: /Riesgos físicos climáticos/i, area: "Desarrollo y Construcción" },
      { re: /Inversiones y gastos ambientales/i, area: "Desarrollo y Construcción" },
      { re: /Categoría 2-Bienes de capital/i, area: "Desarrollo y Construcción" },
      // Lo que se coloca: el arrendamiento del local y su uso son del área que
      // comercializa el metro cuadrado.
      { re: /productos\/servicios sostenibles/i, area: "Comercialización" },
      { re: /Categoría 11-Uso de los productos vendidos/i, area: "Comercialización" },
    ],
  },
  {
    slug: "frisa",
    nombre: "Grupo Frisa",
    denominacion_formal: "",
    prefijo: "FRS",
    logo: "frisa.png",
    areas: [
      "Desarrollo y Construcción",
      "Operación y Mantenimiento",
      "Comercialización",
      "Capital Humano",
      "Administración y Finanzas",
    ],
    mapa: {
      RH: "Capital Humano",
      Operaciones: "Operación y Mantenimiento",
      Finanzas: "Administración y Finanzas",
      // Sin área de sostenibilidad en el catálogo: el expediente del Consejo y
      // el plan de transición los arma la dirección corporativa.
      "Gobierno Corporativo": "Administración y Finanzas",
      Dirección: "Administración y Finanzas",
    },
    // Mismo criterio que CADU y O'Donnell: en una desarrolladora la inversión
    // ambiental es la obra, y el riesgo físico y los bienes de capital son de
    // quien construye; la energía del inmueble ya entregado es de quien lo
    // opera y lo mantiene.
    mueve: [
      { re: /Riesgos físicos climáticos/i, area: "Desarrollo y Construcción" },
      { re: /Inversiones y gastos ambientales/i, area: "Desarrollo y Construcción" },
      { re: /Categoría 2-Bienes de capital/i, area: "Desarrollo y Construcción" },
      // Lo entregado en uso y el ingreso sostenible son de quien lo coloca.
      { re: /productos\/servicios sostenibles/i, area: "Comercialización" },
      { re: /Categoría 11-Uso de los productos vendidos/i, area: "Comercialización" },
    ],
  },
  {
    slug: "fondo-de-fondos",
    nombre: "Fondo de Fondos",
    denominacion_formal: "",
    prefijo: "FDF",
    logo: "fondo-de-fondos.png",
    areas: [
      "Inversiones y Riesgos",
      "Administración de Portafolios",
      "Cumplimiento",
      "Capital Humano",
      "Administración y Finanzas",
    ],
    mapa: {
      RH: "Capital Humano",
      Operaciones: "Administración de Portafolios",
      Finanzas: "Administración y Finanzas",
      "Gobierno Corporativo": "Cumplimiento",
      Dirección: "Inversiones y Riesgos",
    },
    // Es el caso extremo del criterio financiero de TRATON y Afirme: en una
    // administradora de fondos de capital la huella de la oficina es ruido y la
    // Categoría 15 no es una categoría más — es la materia del negocio.
    mueve: [
      { re: /Categoría 15-Inversiones/i, area: "Inversiones y Riesgos" },
      { re: /Efectos financieros de riesgos climáticos/i, area: "Inversiones y Riesgos" },
      { re: /Riesgos físicos climáticos/i, area: "Inversiones y Riesgos" },
      { re: /Política de derechos humanos/i, area: "Cumplimiento" },
    ],
  },
  {
    slug: "odonnell",
    nombre: "O'Donnell",
    denominacion_formal: "",
    prefijo: "ODN",
    // Retirado: O'Donnell pasó a cliente real (encargo odonnell-alta-real). El mockup se renombró a odonnell-demo /
    // ODND y quedó inactivo; el slug odonnell es del tenant real. Este script ya no lo toca (ni con --solo).
    retirado: "cliente real desde noviembre de 2026",
    logo: "odonnell.png",
    areas: [
      "Desarrollo y Construcción",
      "Operación de Parques",
      "Comercialización",
      "Capital Humano",
      "Administración y Finanzas",
    ],
    mapa: {
      RH: "Capital Humano",
      Operaciones: "Operación de Parques",
      Finanzas: "Administración y Finanzas",
      "Gobierno Corporativo": "Administración y Finanzas",
      Dirección: "Administración y Finanzas",
    },
    // Mismo criterio que CADU: en una desarrolladora la inversión ambiental es
    // la obra, y el riesgo físico y los bienes de capital son de quien levanta
    // la nave; la energía del parque ya operando es de quien lo administra.
    mueve: [
      { re: /Riesgos físicos climáticos/i, area: "Desarrollo y Construcción" },
      { re: /Inversiones y gastos ambientales/i, area: "Desarrollo y Construcción" },
      { re: /Categoría 2-Bienes de capital/i, area: "Desarrollo y Construcción" },
      // La nave arrendada en uso y el ingreso sostenible son de quien la coloca.
      { re: /productos\/servicios sostenibles/i, area: "Comercialización" },
      { re: /Categoría 11-Uso de los productos vendidos/i, area: "Comercialización" },
    ],
  },
  {
    slug: "clepsa",
    nombre: "Libramiento Elevado de Puebla (CLEPSA)",
    denominacion_formal: "",
    prefijo: "LEP",
    logo: "clepsa.png",
    // Seis áreas, no cinco: una concesionaria de peaje separa quien cobra y
    // opera de quien conserva la estructura, y la seguridad vial es una función
    // con nombre propio. El script no impone un número — genera un usuario por
    // área—, así que este prospecto trae ocho cuentas en vez de siete.
    areas: [
      "Operación y Peaje",
      "Conservación y Mantenimiento",
      "Seguridad Vial",
      "Recursos Humanos",
      "Finanzas",
      "Cumplimiento",
    ],
    mapa: {
      RH: "Recursos Humanos",
      Operaciones: "Operación y Peaje",
      Finanzas: "Finanzas",
      // En una concesionaria el expediente del Consejo y el plan de transición
      // los lleva Cumplimiento: es el área que responde ante el concedente y
      // ante el grupo, y la que ya vive de acreditar obligaciones.
      "Gobierno Corporativo": "Cumplimiento",
      Dirección: "Cumplimiento",
    },
    mueve: [
      // Lo que cierra una autopista elevada —derrumbe, inundación, viento— es
      // materia de seguridad vial antes que de reporte ambiental. Es además la
      // única entrega de la escena que le da movimiento a esa área: la plantilla
      // no trae ninguna solicitud de siniestralidad.
      { re: /Riesgos físicos climáticos/i, area: "Seguridad Vial" },
      // La estructura y su huella operativa son de quien la conserva: el diésel
      // de la maquinaria, el capex ambiental, el agua, los residuos de obra y
      // los bienes de capital del propio viaducto.
      { re: /Consumo de combustibles fósiles/i, area: "Conservación y Mantenimiento" },
      { re: /Inversiones y gastos ambientales/i, area: "Conservación y Mantenimiento" },
      { re: /Categoría 2-Bienes de capital/i, area: "Conservación y Mantenimiento" },
      { re: /Consumo de agua/i, area: "Conservación y Mantenimiento" },
      { re: /disposición de residuos/i, area: "Conservación y Mantenimiento" },
    ],
  },
  {
    slug: "banco-base",
    nombre: "Banco Base",
    denominacion_formal: "",
    prefijo: "BASE",
    logo: "banco-base.png",
    areas: [
      "Operaciones y Administración",
      "Crédito y Banca",
      "Riesgos",
      "Cumplimiento",
      "Recursos Humanos",
      "Finanzas",
    ],
    mapa: {
      RH: "Recursos Humanos",
      Operaciones: "Operaciones y Administración",
      Finanzas: "Finanzas",
      // En un grupo financiero el expediente del Consejo lo arma Cumplimiento:
      // es quien ya responde ante el regulador y lleva el registro formal.
      "Gobierno Corporativo": "Cumplimiento",
      Dirección: "Cumplimiento",
    },
    // Mismo criterio que TRATON, Afirme y Fondo de Fondos: en banca lo material
    // no es la huella de las sucursales, es la cartera y el balance.
    mueve: [
      // Riesgos es la segunda línea de defensa: le toca el riesgo físico y todo
      // lo prospectivo —el plan de transición y los escenarios—, que la
      // plantilla pide por Dirección. Sin esto el área se quedaría con una sola
      // solicitud y en el mockup se leería como un área de adorno.
      { re: /Riesgos físicos climáticos/i, area: "Riesgos" },
      { re: /Plan de transición climática/i, area: "Riesgos" },
      { re: /Análisis de escenarios climáticos/i, area: "Riesgos" },
      // La Categoría 15 es la cartera: la huella del banco es a quién le presta,
      // no su consumo eléctrico. Va con el área que origina el crédito, junto
      // con el ingreso de productos sostenibles que ella misma coloca.
      { re: /productos\/servicios sostenibles/i, area: "Crédito y Banca" },
      { re: /Categoría 15-Inversiones/i, area: "Crédito y Banca" },
    ],
  },
  {
    slug: "montepio",
    nombre: "Montepío Luz Saviñón",
    denominacion_formal: "",
    prefijo: "MLS",
    logo: "montepio.png",
    areas: [
      "Operación de Sucursales",
      "Crédito Prendario y Valuación",
      "Riesgos",
      "Cumplimiento",
      "Recursos Humanos",
      "Finanzas",
    ],
    mapa: {
      RH: "Recursos Humanos",
      // La operación es la red de sucursales: es donde está el consumo, la
      // flota de traslado de valores y las bóvedas.
      Operaciones: "Operación de Sucursales",
      Finanzas: "Finanzas",
      // Institución de asistencia privada y emisora de deuda: quien responde
      // ante la autoridad y lleva el expediente formal del Patronato es
      // Cumplimiento, igual que en Banco Base.
      "Gobierno Corporativo": "Cumplimiento",
      Dirección: "Cumplimiento",
    },
    // Casa de empeño: lo material no es la huella de las sucursales sino la
    // prenda —su valuación, su custodia y su almacenamiento—, y la cartera de
    // inversión que respalda la emisión de deuda.
    mueve: [
      // Riesgos es la segunda línea de defensa, como en los demás financieros:
      // el riesgo físico sobre la red y todo lo prospectivo. Sin esto el área
      // se quedaría con una sola solicitud y se leería como adorno.
      { re: /Riesgos físicos climáticos/i, area: "Riesgos" },
      { re: /Plan de transición climática/i, area: "Riesgos" },
      { re: /Análisis de escenarios climáticos/i, area: "Riesgos" },
      // El área que valúa la prenda es la que coloca el préstamo y la que
      // conoce la cartera de inversión: el ingreso sostenible y la Categoría 15
      // son suyos, no de Finanzas, que solo los consolida.
      { re: /productos\/servicios sostenibles/i, area: "Crédito Prendario y Valuación" },
      { re: /Categoría 15-Inversiones/i, area: "Crédito Prendario y Valuación" },
    ],
  },
  {
    slug: "megacable",
    nombre: "Megacable",
    denominacion_formal: "",
    prefijo: "MEGA",
    logo: "megacable.png",
    areas: [
      "Operación de Red",
      "Infraestructura y Energía",
      "Comercial y Atención a Clientes",
      "Tecnología y Ciberseguridad",
      "Recursos Humanos",
      "Finanzas",
    ],
    mapa: {
      RH: "Recursos Humanos",
      Operaciones: "Operación de Red",
      Finanzas: "Finanzas",
      // En una operadora cotizada el expediente del Consejo lo arma Finanzas,
      // que es quien ya prepara el reporte a la Bolsa. No hay un área de
      // cumplimiento separada en este mockup.
      "Gobierno Corporativo": "Finanzas",
      Dirección: "Finanzas",
    },
    // Telecomunicaciones: lo material es la RED —su energía y su exposición
    // física—, no el consumo de las oficinas. Las tres áreas técnicas se
    // reparten la huella según quién opera cada cosa.
    mueve: [
      // Tecnología opera los centros de datos, la cabecera y los nodos: ahí
      // está el grueso del consumo eléctrico y ahí pega el riesgo físico.
      // Sin estas dos, el área se quedaría con la Categoría 15 y ninguna
      // entrega, y en el mockup se leería como un área de adorno.
      { re: /Riesgos físicos climáticos/i, area: "Tecnología y Ciberseguridad" },
      { re: /Consumo de energía eléctrica/i, area: "Tecnología y Ciberseguridad" },
      { re: /Categoría 15-Inversiones/i, area: "Tecnología y Ciberseguridad" },
      // Infraestructura lleva la planta física: plantas de emergencia, flota de
      // instalación y mantenimiento, y lo prospectivo de la red.
      { re: /Consumo de combustibles fósiles/i, area: "Infraestructura y Energía" },
      { re: /Consumo eléctrico corporativo/i, area: "Infraestructura y Energía" },
      { re: /Plan de transición climática/i, area: "Infraestructura y Energía" },
      { re: /Análisis de escenarios climáticos/i, area: "Infraestructura y Energía" },
      // El ingreso de productos sostenibles lo coloca quien atiende al
      // suscriptor, no quien lo consolida.
      { re: /productos\/servicios sostenibles/i, area: "Comercial y Atención a Clientes" },
    ],
  },
  {
    slug: "rotoplas",
    nombre: "Rotoplas",
    denominacion_formal: "",
    prefijo: "ROTO",
    logo: "rotoplas.png",
    areas: [
      "Operaciones y Manufactura",
      "Cadena de Suministro",
      "Comercial e Innovación",
      "Riesgos y Cumplimiento",
      "Recursos Humanos",
      "Finanzas",
    ],
    mapa: {
      RH: "Recursos Humanos",
      Operaciones: "Operaciones y Manufactura",
      Finanzas: "Finanzas",
      // En una emisora industrial el expediente del Consejo, la política de
      // derechos humanos y el apetito de riesgo viven juntos en un área de
      // riesgos y cumplimiento; no hay una dirección de sostenibilidad aparte.
      "Gobierno Corporativo": "Riesgos y Cumplimiento",
      Dirección: "Riesgos y Cumplimiento",
    },
    // Soluciones de agua: lo material es la MANUFACTURA de tinacos, tuberías y
    // equipos —resina, energía de las plantas y la distribución del producto—,
    // no el consumo de las oficinas. Las plantas se quedan con Alcance 1 y 2;
    // lo que depende de proveedores y fletes se va a quien los contrata.
    mueve: [
      // Compras lleva la resina y los fletes: ahí está el grueso del Alcance 3
      // de un fabricante de plástico. Sin estas tres, Cadena de Suministro se
      // quedaría sin una sola solicitud y en el mockup se leería como adorno.
      { re: /Alcance 3 — total/i, area: "Cadena de Suministro" },
      { re: /Categoría 1-Bienes y servicios adquiridos/i, area: "Cadena de Suministro" },
      { re: /Categoría 4-Transporte/i, area: "Cadena de Suministro" },
      // Lo prospectivo del clima —sequía e inundación sobre las plantas, la
      // ruta de transición y los escenarios— lo arma quien administra riesgos.
      { re: /Riesgos físicos climáticos/i, area: "Riesgos y Cumplimiento" },
      { re: /Plan de transición climática/i, area: "Riesgos y Cumplimiento" },
      { re: /Análisis de escenarios climáticos/i, area: "Riesgos y Cumplimiento" },
      // El ingreso de soluciones sostenibles (purificación, tratamiento,
      // captación) lo coloca quien diseña y vende el portafolio.
      { re: /productos\/servicios sostenibles/i, area: "Comercial e Innovación" },
      // Las inversiones son de Tesorería, no de la planta.
      { re: /Categoría 15-Inversiones/i, area: "Finanzas" },
    ],
  },
  {
    // Administrador de fondos de capital privado de energía e infraestructura
    // (CKD AINDACK 18A). Encargo docs/encargos/2026-10-01-mockup-ainda.md.
    slug: "ainda",
    nombre: "AINDA Energía & Infraestructura",
    denominacion_formal: "",
    // AIND y no AINDA: el formato de folio es ^[A-Z]{3,4}$ y no se amplía por
    // un mockup (encargo §7).
    prefijo: "AIND",
    logo: "ainda.png",
    // Un administrador de fondos no tiene un informe de emisora que enseñar con
    // la vitrina del Suplemento: se apaga. Y lleva un auditor externo, para que
    // el prospecto vea el aseguramiento desde dentro.
    vitrina: false,
    auditor: true,
    areas: [
      "Inversiones y Portafolio",
      "Gestión de Activos",
      "Riesgos y Cumplimiento",
      "Relación con Inversionistas",
      "Recursos Humanos",
      "Finanzas y Administración",
    ],
    mapa: {
      RH: "Recursos Humanos",
      // Lo operativo de un fondo de infraestructura es la operación de los
      // activos en cartera: plantas, carreteras, líneas.
      Operaciones: "Gestión de Activos",
      Finanzas: "Finanzas y Administración",
      "Gobierno Corporativo": "Riesgos y Cumplimiento",
      // Hacia los inversionistas —LPs, tenedores del CKD— habla la dirección.
      Dirección: "Relación con Inversionistas",
    },
    mueve: [
      // En un fondo, el Alcance 3 que importa son las emisiones FINANCIADAS
      // (Categoría 15): se arman desde la cartera, igual que el ingreso de
      // activos sostenibles. Sin estas tres, Inversiones y Portafolio quedaría
      // vacía.
      { re: /Alcance 3 — total/i, area: "Inversiones y Portafolio" },
      { re: /Categoría 15-Inversiones/i, area: "Inversiones y Portafolio" },
      { re: /productos\/servicios sostenibles/i, area: "Inversiones y Portafolio" },
      // Lo prospectivo del clima sobre la cartera lo arma quien administra riesgos.
      { re: /Riesgos físicos climáticos/i, area: "Riesgos y Cumplimiento" },
      { re: /Plan de transición climática/i, area: "Riesgos y Cumplimiento" },
      { re: /Análisis de escenarios climáticos/i, area: "Riesgos y Cumplimiento" },
      { re: /Efectos financieros de riesgos climáticos/i, area: "Finanzas y Administración" },
      // El Comité Técnico del CKD y su composición se reportan a los tenedores.
      { re: /Composición y responsabilidades del Consejo/i, area: "Relación con Inversionistas" },
      { re: /Competencias del Consejo/i, area: "Relación con Inversionistas" },
    ],
  },
  {
    slug: "pinfra",
    nombre: "PINFRA",
    denominacion_formal: "",
    prefijo: "PINF",
    logo: "pinfra.png",
    // Concesionaria de autopistas de peaje, con planta de asfalto y terminal
    // portuaria en Altamira. Emisora: la vitrina se queda encendida (sin la
    // clave) y no lleva auditor.
    areas: [
      "Operación de Autopistas y Peaje",
      "Conservación y Construcción",
      "Seguridad Vial y Ambiental",
      "Riesgos y Cumplimiento",
      "Recursos Humanos",
      "Finanzas",
    ],
    mapa: {
      Operaciones: "Operación de Autopistas y Peaje",
      RH: "Recursos Humanos",
      Finanzas: "Finanzas",
      "Gobierno Corporativo": "Riesgos y Cumplimiento",
      Dirección: "Riesgos y Cumplimiento",
    },
    mueve: [
      // El Alcance 3 de una concesionaria lo domina la cadena de obra y
      // suministro: insumos, asfalto y su transporte.
      { re: /Alcance 3 — total/i, area: "Conservación y Construcción" },
      { re: /Categoría 1-Bienes y servicios adquiridos/i, area: "Conservación y Construcción" },
      { re: /Categoría 4-Transporte/i, area: "Conservación y Construcción" },
      // La gestión ambiental: combustibles, agua y residuos. `residuos` también
      // atrapa la Categoría 5 del Alcance 3 (residuos de las operaciones), a
      // propósito.
      { re: /Consumo de combustibles fósiles/i, area: "Seguridad Vial y Ambiental" },
      { re: /consumo de agua/i, area: "Seguridad Vial y Ambiental" },
      { re: /residuos/i, area: "Seguridad Vial y Ambiental" },
      // Lo prospectivo del clima lo arma quien administra riesgos.
      { re: /Riesgos físicos climáticos/i, area: "Riesgos y Cumplimiento" },
      { re: /Plan de transición climática/i, area: "Riesgos y Cumplimiento" },
      { re: /Análisis de escenarios climáticos/i, area: "Riesgos y Cumplimiento" },
      { re: /productos\/servicios sostenibles/i, area: "Finanzas" },
    ],
  },
  {
    slug: "portafolio-durango",
    nombre: "Portafolio Durango (AINDA Fondo II)",
    denominacion_formal: "",
    prefijo: "PDUR",
    logo: "portafolio-durango.png",
    // Seis proyectos de generación fotovoltaica en Durango, 146.5 MWp / 112.5 MWac:
    // Versalles de las Cuatas (84 MWp) y Las Ánimas II (62.5 MWp), operados por
    // Eosol Energy de México, en operación desde 2020 y adquiridos en septiembre de
    // 2025. Solo contexto: los datos del mockup siguen siendo ilustrativos.
    // Vitrina encendida (la clave no se pone) y sin auditor.
    areas: [
      "Operación y Mantenimiento",
      "Gestión de Activos",
      "Medio Ambiente y Seguridad",
      "Riesgos y Cumplimiento",
      "Recursos Humanos",
      "Finanzas",
    ],
    mapa: {
      Operaciones: "Operación y Mantenimiento",
      RH: "Recursos Humanos",
      Finanzas: "Finanzas",
      "Gobierno Corporativo": "Gestión de Activos",
      Dirección: "Gestión de Activos",
    },
    mueve: [
      // Cat. 1 y Cat. 4 ya caen en Operación y Mantenimiento por el mapa; se dejan
      // escritas porque es la decisión del reparto (Esteban, 14/10/2026).
      { re: /Categoría 1-Bienes y servicios adquiridos/i, area: "Operación y Mantenimiento" },
      { re: /Categoría 4-Transporte/i, area: "Operación y Mantenimiento" },
      // La gestión ambiental: agua, combustibles y residuos. `residuos` también
      // atrapa la Categoría 5 del Alcance 3, a propósito (como en PINFRA).
      { re: /consumo de agua/i, area: "Medio Ambiente y Seguridad" },
      { re: /residuos/i, area: "Medio Ambiente y Seguridad" },
      { re: /Consumo de combustibles fósiles/i, area: "Medio Ambiente y Seguridad" },
      // Lo prospectivo del clima lo arma quien administra riesgos.
      { re: /Riesgos físicos climáticos/i, area: "Riesgos y Cumplimiento" },
      { re: /Plan de transición climática/i, area: "Riesgos y Cumplimiento" },
      { re: /Análisis de escenarios climáticos/i, area: "Riesgos y Cumplimiento" },
      // Ya caen en Finanzas por el mapa; escritas por la misma razón.
      { re: /productos\/servicios sostenibles/i, area: "Finanzas" },
      { re: /Efectos financieros de riesgos climáticos/i, area: "Finanzas" },
    ],
    // Un portafolio fotovoltaico emite poco: las cifras comunes de la escena
    // (100,000 / 50,000 / 250,000 tCO2e) se leerían mal. Siguen siendo redondas y
    // de un dígito significativo, ilustrativas como las demás.
    cifrasEscena: [
      { re: /Inventario GEI Alcance 1/i, valor: 200 },
      { re: /Inventario GEI Alcance 2/i, valor: 2000 },
      { re: /Alcance 3 — total/i, valor: 20000 },
    ],
  },
  {
    slug: "gis",
    nombre: "Grupo Industrial Saltillo",
    denominacion_formal: "Grupo Industrial Saltillo, S.A.B. de C.V.",
    prefijo: "GIS",
    logo: "gis.png",
    // Emisora de la BMV, clave de cotización GISSA, con sede en Saltillo:
    // autopartes de fundición (Draxton) y artículos para el hogar (Cinsa). El
    // seed no escribe el Perfil: la clave y la sede quedan anotadas aquí.
    // Sector SASB: TR-AP (Autopartes) y CG-HP (Artículos para el hogar), que no
    // están en el catálogo (al 2/12/2026 solo FN-CB). Anotado y sin ligar SASB.
    // Nivel estándar: vitrina encendida (la clave no se pone) y sin auditor.
    areas: [
      "Draxton",
      "Cinsa",
      "Capital Humano",
      "Finanzas",
      "EHS y Sustentabilidad",
      "Legal y Gobierno Corporativo",
    ],
    mapa: {
      // Draxton es el negocio de autopartes y lleva la operación de las plantas.
      Operaciones: "Draxton",
      RH: "Capital Humano",
      Finanzas: "Finanzas",
      "Gobierno Corporativo": "Legal y Gobierno Corporativo",
      // Lo prospectivo del clima lo arma el área de sustentabilidad.
      Dirección: "EHS y Sustentabilidad",
    },
    mueve: [
      // Lo que pasa con el producto después de venderse es de Cinsa (vajillas,
      // baterías de cocina, boilers): uso, fin de vida y distribución al cliente,
      // y el ingreso de su portafolio sostenible.
      { re: /Categoría 9-Transporte/i, area: "Cinsa" },
      { re: /Categoría 11-Uso de los productos vendidos/i, area: "Cinsa" },
      { re: /Categoría 12-Tratamiento de los productos vendidos/i, area: "Cinsa" },
      { re: /productos\/servicios sostenibles/i, area: "Cinsa" },
      // La gestión ambiental de las plantas: agua, combustibles y residuos.
      // `residuos` también atrapa la Categoría 5 del Alcance 3, a propósito
      // (como en PINFRA).
      { re: /consumo de agua/i, area: "EHS y Sustentabilidad" },
      { re: /Consumo de combustibles fósiles/i, area: "EHS y Sustentabilidad" },
      { re: /residuos/i, area: "EHS y Sustentabilidad" },
      { re: /Riesgos físicos climáticos/i, area: "EHS y Sustentabilidad" },
      // La política de derechos humanos y su debida diligencia, con el expediente
      // del Consejo.
      { re: /Política de derechos humanos/i, area: "Legal y Gobierno Corporativo" },
    ],
  },
];

const REPORTE ={ nombre: "Informe Anual Sustentable 2025", ejercicio: 2025 };

/** Mismo tope que el uploader de la aplicación (lib/tenants.ts). */
const LOGO_MAX_ANCHO = 400;

// Nombres de plantilla preferidos, en orden. Si ninguno está, se toma la que más
// rubros tenga: lo que el reporte necesita para que su Excel resuelva celdas son
// los rubros, no el nombre (local y staging las nombraron distinto).
const PLANTILLAS_PREFERIDAS = [
  "Plantilla IAS NIIF S1/S2 (con rubros)",
  "Checklist base NIIF S1/S2 [DEMO]",
];

// -----------------------------------------------------------------------------
// El estado escénico: qué se ve al abrir el mockup.
//
// Seis solicitudes con entrega, elegidas para que la pantalla cuente la historia
// completa en un scroll: tres validadas (llenan celdas del Excel y mueven los
// anillos de cobertura), una con observación abierta, una con el visto bueno del
// área esperando validación, y una recién recibida.
//
// Las tres validadas son las de GEI Alcance 1, 2 y 3-total a propósito: son los
// rubros que el mapeo celda↔dato resuelve, así que son las que hacen que el Excel
// salga con números en NIIF S2 29(a)(i) en vez de vacío.
//
// CIFRAS: redondas y de un solo dígito significativo. No es descuido — es lo que
// hace evidente que son ilustrativas.
// -----------------------------------------------------------------------------
const ESCENA = [
  {
    re: /Inventario GEI Alcance 1/i,
    valor: 100000,
    unidad: "tCO2e",
    estado: "validado",
    dias: 20,
  },
  {
    re: /Inventario GEI Alcance 2/i,
    valor: 50000,
    unidad: "tCO2e",
    estado: "validado",
    dias: 20,
  },
  {
    re: /Alcance 3 — total/i,
    valor: 250000,
    unidad: "tCO2e",
    estado: "validado",
    dias: 20,
  },
  {
    // Del área de finanzas (o comercial, según el prospecto): la observación no
    // cae en la misma área que las tres validadas a propósito — un mockup en el
    // que solo se mueve un área se ve como una plataforma de un solo usuario.
    re: /productos\/servicios sostenibles/i,
    valor: 20,
    unidad: "%",
    estado: "observaciones",
    dias: 35,
    observacion:
      "El porcentaje viene sin la definición de qué se contó como producto o " +
      "servicio sostenible, y sin el ingreso total que sirve de base. NIIF S1 pide " +
      "el criterio junto con la cifra: sin él el dato no es comparable ni auditable.",
  },
  {
    re: /Horas de capacitación/i,
    valor: 15000,
    unidad: "horas",
    estado: "en_revision",
    dias: 35,
    vistoBueno: true,
  },
  {
    // Cualitativa: entrega documento y NO lleva cifra. Que en la misma pantalla
    // convivan las dos formas de entrega es parte de lo que hay que mostrar.
    re: /Diversidad e inclusión/i,
    valor: null,
    estado: "recibido",
    dias: 50,
  },

  // ---------------------------------------------------------------------------
  // LAS CUATRO PARA QUE LOS CUATRO PILARES TENGAN COLOR.
  //
  // El mockup es para vender, y un tablero con los cuatro anillos en 0% dice
  // "plataforma vacía" en la pantalla que más se enseña. Cuáles validar NO es
  // cuestión de gusto: la cobertura de un datapoint exige que TODAS sus
  // solicitudes ligadas estén validadas (N:N), así que hay que validar las que
  // son la ÚNICA fuente de un datapoint de cada pilar. Se midió contra
  // `mapeo_solicitud_datapoint`, y esto es lo que cada una enciende:
  //
  //   Composición del Consejo   → gobernanza: NIIF S2 6(a)
  //   Competencias del Consejo  → gobernanza: NIIF S1 27(a)(ii), NIIF S2 6(a)(ii)
  //   Riesgos físicos           → estrategia: NIIF S2 10 · métricas: NIIF S2 29(c)
  //   Política de der. humanos  → riesgos: NIIF S1 44(a)(i)a(v)  ← el ÚNICO
  //                               datapoint del pilar Riesgos con solicitud
  //
  // Las cuatro son cualitativas en la plantilla: entregan documento, no cifra,
  // así que ninguna toca el Excel de taxonomía. Las celdas de la norma siguen
  // saliendo solo de las tres de GEI.
  // ---------------------------------------------------------------------------
  {
    re: /Composición y responsabilidades del Consejo/i,
    valor: null,
    estado: "validado",
    dias: 20,
  },
  {
    re: /Competencias del Consejo/i,
    valor: null,
    estado: "validado",
    dias: 20,
  },
  {
    re: /Riesgos físicos climáticos/i,
    valor: null,
    estado: "validado",
    dias: 20,
  },
  {
    // Sin esta, el pilar Riesgos se queda en 0% por más que se validen las de
    // clima: es la única solicitud de la plantilla ligada a su datapoint.
    re: /Política de derechos humanos/i,
    valor: null,
    estado: "validado",
    dias: 20,
  },
  {
    // Comparte datapoint con las de GEI (NIIF S2 EI14-E18 y 29(a)(i)): sin ella
    // esos dos quedan parciales por más que las de GEI estén validadas.
    re: /Consumo de combustibles fósiles/i,
    valor: null,
    estado: "validado",
    dias: 20,
  },
  {
    // Es del área financiera de la plantilla, y es la que le da movimiento a la
    // quinta área de Inmobilia (donde el resto de la escena no cae). No está
    // aquí solo por eso: es la fuente ÚNICA de `NIIF S2 16(a)` y `16(b)`, los
    // dos datapoints de Estrategia sobre efectos financieros del clima, así que
    // sube el anillo más flojo de 6 % a 11 %. En TRATON el `mueve` la lleva a
    // Riesgos, que es donde vive ese análisis en una financiera.
    re: /Efectos financieros de riesgos climáticos/i,
    valor: null,
    estado: "validado",
    dias: 35,
  },
];

/**
 * `cifrasEscena` (opcional por prospecto): sobreescribe el valor de una entrada
 * de ESCENA, identificada por su mismo patrón. Unidad, estado, plazo y
 * justificación no cambian. Sin la propiedad, el valor es el de ESCENA.
 */
const valorEscena = (p, e) => (p.cifrasEscena ?? []).find((c) => c.re.source === e.re.source)?.valor ?? e.valor;

/** Un patrón de `cifrasEscena` que no está en ESCENA aborta antes de conectarse: una errata no deja la cifra común. */
function validarCifrasEscena(prospectos) {
  for (const p of prospectos) {
    for (const c of p.cifrasEscena ?? []) {
      if (!ESCENA.some((e) => e.re.source === c.re.source && e.valor != null)) {
        console.error(`\n❌ ${p.slug}: cifrasEscena trae ${c.re}, que no es una entrada con cifra de ESCENA. No se escribió nada.\n`);
        process.exit(2);
      }
    }
  }
}

/** Plazo por default de las que no están en la escena (quedan en solicitado). */
const DIAS_LIMITE_RESTO = 45;

// -----------------------------------------------------------------------------
// Entorno
// -----------------------------------------------------------------------------
const RAIZ = process.cwd();
const DIR_LOGOS = path.join(RAIZ, "logos-demo");

/**
 * Dónde quedan las contraseñas generadas. Es un archivo IGNORADO por git (ver
 * .gitignore) y existe por dos razones concretas:
 *
 *   1. El mockup se abre en una reunión: quien lo presenta necesita las siete
 *      cuentas de ese prospecto a mano, no en el scrollback de una terminal.
 *   2. Sin él, una corrida interrumpida deja cuentas cuya contraseña ya nadie
 *      puede leer, y la única salida es --rehacer. Con él, la corrida siguiente
 *      retoma donde se quedó.
 *
 * Son cuentas @example de emisoras de demostración con datos ilustrativos: lo que
 * protegen es el acceso a un mockup. Aun así el archivo no se versiona.
 */
function leerEnvLocal() {
  const out = {};
  const p = path.join(RAIZ, ".env.local");
  if (!fs.existsSync(p)) return out;
  for (const linea of fs.readFileSync(p, "utf8").split("\n")) {
    const m = /^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/.exec(linea);
    if (m) out[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
  return out;
}
const env = { ...leerEnvLocal(), ...process.env };
const SUPABASE_URL = env.NEXT_PUBLIC_SUPABASE_URL;

// El proyecto de ensayo lleva datos reales copiados de staging (especificación
// §10, «Ensayo de despliegue»). Se rechaza por constante, no por lista: aunque
// su ref aparezca en DEV_REFS_AUTORIZADOS o se confirme con DEMO_TARGET_OK.
const REF_ENSAYO = "PENDIENTE_REF_ENSAYO";
const refsEnsayo = [REF_ENSAYO, env.ENSAYO_REF].filter(Boolean);
if (refsEnsayo.some((r) => (SUPABASE_URL ?? "").includes(r))) {
  console.error("\n❌ El destino es el proyecto de ensayo. Este script no corre ahí.\n");
  process.exit(2);
}

/**
 * Nombre corto del destino: `local`, o la referencia del proyecto de Supabase.
 * Las mismas cuentas existen en local y en staging con contraseñas DISTINTAS
 * (son bases distintas), así que el archivo de credenciales va por destino. Con
 * un solo archivo, correr contra staging borraría las de local sin avisar.
 */
function claveDestino(url) {
  if (!url) return "desconocido";
  if (/127\.0\.0\.1|localhost/.test(url)) return "local";
  try {
    return new URL(url).hostname.split(".")[0];
  } catch {
    return "desconocido";
  }
}
const DESTINO = claveDestino(SUPABASE_URL);
const DIR_CRED = path.join(RAIZ, ".credenciales-demo");
const CRED_FILE = path.join(DIR_CRED, `prospectos-${DESTINO}.json`);

// Migración del archivo único de antes de que hubiera más de un destino. Se
// mueve, no se copia: dos archivos con las mismas cuentas y contraseñas
// distintas es la forma más rápida de entrar a un mockup con la credencial
// equivocada y no entender por qué.
{
  const legado = path.join(DIR_CRED, "prospectos.json");
  if (DESTINO === "local" && fs.existsSync(legado) && !fs.existsSync(CRED_FILE)) {
    fs.renameSync(legado, CRED_FILE);
    console.log(`  (credenciales movidas a ${path.relative(RAIZ, CRED_FILE)})`);
  }
}

function leerCredenciales() {
  try {
    return JSON.parse(fs.readFileSync(CRED_FILE, "utf8"));
  } catch {
    return {};
  }
}
function guardarCredenciales(mapa) {
  fs.mkdirSync(DIR_CRED, { recursive: true });
  fs.writeFileSync(CRED_FILE, `${JSON.stringify(mapa, null, 2)}\n`, { mode: 0o600 });
}
const ANON = env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const SERVICE = env.SUPABASE_SERVICE_ROLE_KEY;
// El rol `admin` de IRStrat, no `analista`: marcar un tenant como de
// demostración es acción de administrador (trg_tenant_es_demo).
const ADMIN_EMAIL = env.ADMIN_EMAIL || "admin@irstrat.example";
// SIN valor por defecto. La contraseña del seed dejó de servir en staging al
// rotarse las cuentas del seed (despliegue v29, 30/09/2026), y un default que en
// un destino entra y en otro no esconde de qué cuenta se trata. Se pasa en el
// entorno de la ejecución —en local, la del seed; en staging, la de
// .credenciales-demo/seed-<ref>.json leída dentro del subshell— y no se imprime.
const ADMIN_PASSWORD = env.ADMIN_PASSWORD;
if (!ADMIN_PASSWORD) {
  console.error(
    `\n❌ Falta ADMIN_PASSWORD (la de ${ADMIN_EMAIL} en este destino). Pásala en el entorno\n` +
      "   de la ejecución; el script ya no asume la contraseña del seed.\n"
  );
  process.exit(2);
}

const args = process.argv.slice(2);
const REHACER = args.includes("--rehacer");
const SOLO_LIMPIAR = args.includes("--limpiar");
const SOLO = (() => {
  const i = args.indexOf("--solo");
  return i >= 0 ? args[i + 1] : null;
})();
// Reparación de un clonado interrumpido: se pide a mano, para UN mockup. Ver asegurarReporte.
const COMPLETAR_REPORTE = args.includes("--completar-reporte");
if (COMPLETAR_REPORTE && (!SOLO || REHACER || SOLO_LIMPIAR)) {
  console.error("\n❌ --completar-reporte va con --solo <slug> y sin --rehacer ni --limpiar. No se escribió nada.\n");
  process.exit(2);
}

const log = (...a) => console.log(...a);
const paso = (t) => console.log(`\n▸ ${t}`);

/** Contraseña fuerte y legible. Nunca una compartida ni la del seed demo. */
function passwordFuerte() {
  const abc = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789";
  const bytes = crypto.randomBytes(15);
  const ch = Array.from(bytes, (b) => abc[b % abc.length]);
  return `${ch.slice(0, 5).join("")}-${ch.slice(5, 10).join("")}-${ch.slice(10, 15).join("")}!`;
}

/** Fecha de hoy + N días en YYYY-MM-DD (hora local, como la pone una persona). */
function enDias(n) {
  const f = new Date();
  f.setDate(f.getDate() + n);
  const p = (x) => String(x).padStart(2, "0");
  return `${f.getFullYear()}-${p(f.getMonth() + 1)}-${p(f.getDate())}`;
}

const fmt = (n) => new Intl.NumberFormat("es-MX").format(n);

const MIME_POR_EXT = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  svg: "image/svg+xml",
  webp: "image/webp",
};

/**
 * Prepara el logo para subirlo. Devuelve `{ bytes, ext, tipo, ancho }`.
 *
 * Los archivos que entrega diseño suelen venir a resolución de imprenta (4500 px)
 * y el slot donde se pintan mide 32. El uploader de /admin/clientes reduce en el
 * NAVEGADOR a `LOGO_MAX_ANCHO` (400 px) antes de subir; aquí no hay navegador, así
 * que se hace con `sips`, que viene con macOS. Si no está disponible se sube el
 * original y se avisa: un logo pesado es un desperdicio, no un defecto.
 */
function prepararLogo(rutaOrigen) {
  const ext = path.extname(rutaOrigen).slice(1).toLowerCase();
  const tipo = MIME_POR_EXT[ext];
  if (!tipo) {
    throw new Error(`Formato de logo no admitido: .${ext}. Usa PNG, JPG, SVG o WebP.`);
  }
  const original = fs.readFileSync(rutaOrigen);
  // Los vectoriales no se reescalan: no tienen resolución que sobre.
  if (ext === "svg") return { bytes: original, ext, tipo, nota: null };

  const tmp = path.join(
    os.tmpdir(),
    `logo-demo-${crypto.randomBytes(6).toString("hex")}.${ext}`
  );
  try {
    execFileSync("sips", ["-Z", String(LOGO_MAX_ANCHO), rutaOrigen, "--out", tmp], {
      stdio: "pipe",
    });
    const reducido = fs.readFileSync(tmp);
    fs.unlinkSync(tmp);
    return {
      bytes: reducido,
      ext,
      tipo,
      nota: `reducido a ${LOGO_MAX_ANCHO} px (${Math.round(original.length / 1024)} kB → ${Math.round(reducido.length / 1024)} kB)`,
    };
  } catch {
    try {
      fs.unlinkSync(tmp);
    } catch {
      /* no se creó */
    }
    return {
      bytes: original,
      ext,
      tipo,
      nota: `sin reducir (sips no disponible): ${Math.round(original.length / 1024)} kB`,
    };
  }
}

const huella = (bytes) => crypto.createHash("sha256").update(bytes).digest("hex").slice(0, 12);

/**
 * Nombre de objeto seguro para storage — la MISMA función que usan el portal y el
 * panel (`nombreSeguro`). Las claves de storage no admiten acentos ni guiones
 * largos: el nombre bonito viaja en `evidencias.nombre_original`, que es el que
 * la interfaz muestra y el que se descarga.
 */
function nombreSeguro(nombre) {
  const base = nombre.normalize("NFKD").replace(/[^\w.\- ]+/g, "").trim();
  return base.replace(/\s+/g, "_").slice(0, 120) || "archivo";
}

// -----------------------------------------------------------------------------
// Conexión: sesión de STAFF (RLS activo) + service_role para lo que en la propia
// aplicación también corre con service_role (alta de cuentas en auth).
// -----------------------------------------------------------------------------
/**
 * `fetch` de los clientes de Supabase. Una falla de red llega a supabase-js como
 * «TypeError: fetch failed» y la causa (ECONNRESET, UND_ERR_SOCKET, ETIMEDOUT…)
 * se pierde en el mensaje. Aquí se escribe en el log, con el método y la ruta, y
 * el error se vuelve a lanzar tal cual. Ni la query (lleva filtros) ni los
 * encabezados (llevan llaves) salen al log.
 */
async function fetchConCausa(input, init) {
  try {
    return await fetch(input, init);
  } catch (e) {
    let ruta = "?";
    try {
      ruta = new URL(typeof input === "string" ? input : input.url).pathname;
    } catch {
      /* sin ruta */
    }
    const metodo = init?.method ?? (typeof input === "object" ? input.method : null) ?? "GET";
    const c = e?.cause;
    const causa = c ? [c.code, c.message].filter(Boolean).join(" · ") : "sin causa";
    log(`  ⚠️  red: ${metodo} ${ruta} · ${e?.message ?? e} · causa: ${causa}`);
    throw e;
  }
}

async function sesion(email, password) {
  const jar = new Map();
  const db = createServerClient(SUPABASE_URL, ANON, {
    global: { fetch: fetchConCausa },
    cookies: {
      getAll: () => [...jar.entries()].map(([name, value]) => ({ name, value })),
      setAll: (a) => a.forEach(({ name, value }) => jar.set(name, value)),
    },
  });
  const { error } = await db.auth.signInWithPassword({ email, password });
  if (error) throw new Error(`login (${email}): ${error.message}`);
  const { data } = await db.auth.getUser();
  return { db, id: data.user.id };
}

async function conectar() {
  if (!SUPABASE_URL || !ANON || !SERVICE) {
    console.error("Faltan NEXT_PUBLIC_SUPABASE_URL / ANON_KEY / SERVICE_ROLE_KEY.");
    process.exit(2);
  }
  const esLocal = /127\.0\.0\.1|localhost/.test(SUPABASE_URL);
  log(`  Destino: ${SUPABASE_URL} ${esLocal ? "(local)" : "⚠️  NO LOCAL"}`);
  if (!esLocal && env.DEMO_TARGET_OK !== "1") {
    console.error(
      "\n❌ El destino no es local y falta la confirmación explícita.\n" +
        "   Estos tenants llevan el nombre y el logo reales de un prospecto:\n" +
        "   subirlos a un ambiente compartido es una decisión, no un detalle.\n" +
        "     DEMO_TARGET_OK=1 node scripts/crear-demo-prospecto.mjs\n"
    );
    process.exit(2);
  }

  const staff = await sesion(ADMIN_EMAIL, ADMIN_PASSWORD);
  const { data: perfil } = await staff.db
    .from("perfiles_usuario")
    .select("rol")
    .eq("id", staff.id)
    .single();
  if (perfil?.rol !== "admin") {
    console.error(
      `\n❌ ${ADMIN_EMAIL} tiene rol '${perfil?.rol}'. Marcar una emisora como de\n` +
        "   demostración es acción del rol 'admin' de IRStrat (trg_tenant_es_demo).\n"
    );
    process.exit(2);
  }
  const admin = createClient(SUPABASE_URL, SERVICE, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: { fetch: fetchConCausa },
  });
  return { db: staff.db, staffId: staff.id, admin };
}

// -----------------------------------------------------------------------------
// Teardown (--rehacer / --limpiar). Mismo orden que el import de GCARSO: los
// objetos de storage primero, porque el borrado en cascada de la base no los ve.
// -----------------------------------------------------------------------------
async function limpiar({ db, admin }, p) {
  const { data: tenant } = await db
    .from("tenants")
    .select("id, es_demo, nombre")
    .eq("slug", p.slug)
    .maybeSingle();
  if (!tenant) return log(`  ${p.slug}: no había nada`);

  // Salvaguarda: este script solo borra emisoras de DEMOSTRACIÓN. Si alguien
  // llegara a dar de alta un cliente real con uno de estos slugs, --rehacer no
  // se lo lleva por delante.
  if (!tenant.es_demo) {
    throw new Error(
      `${p.slug} ("${tenant.nombre}") NO está marcado como demostración: ` +
        "este script no borra clientes reales. Revísalo a mano."
    );
  }

  // Un mockup con auditor (`auditor: true`) deja rastro que NO se borra desde la
  // aplicación: comentarios_auditor y auditor_actividad son append-only y sus
  // llaves al tenant y al perfil son `on delete restrict`. Sin esta guarda el
  // retiro fallaba a la mitad —reportes y archivos ya borrados, el tenant no—.
  // Se comprueba ANTES de tocar nada; retirarlo exige decidir qué pasa con ese
  // registro de auditoría, y esa decisión no la toma el script.
  const rastro = [];
  for (const tabla of ["comentarios_auditor", "auditor_actividad"]) {
    const { count, error } = await db
      .from(tabla)
      .select("id", { count: "exact", head: true })
      .eq("tenant_id", tenant.id);
    if (error) throw new Error(`no se pudo revisar ${tabla} de ${p.slug}: ${error.message}`);
    if (count) rastro.push(`${tabla}: ${count}`);
  }
  if (rastro.length) {
    throw new Error(
      `${p.slug} tiene registro de auditoría (${rastro.join(", ")}). No se borra nada: ` +
        "ese registro es append-only y retirarlo es una decisión, no un paso del script."
    );
  }

  const { data: reportes } = await db.from("reportes").select("id").eq("tenant_id", tenant.id);
  for (const r of reportes ?? []) {
    const { data: sols } = await db.from("solicitudes").select("id").eq("reporte_id", r.id);
    for (const s of sols ?? []) {
      const carpeta = `${tenant.id}/${s.id}`;
      const { data: objs } = await admin.storage.from("evidencias").list(carpeta);
      if (objs?.length) {
        await admin.storage
          .from("evidencias")
          .remove(objs.map((o) => `${carpeta}/${o.name}`));
      }
    }
  }
  // El logo vive en su propia carpeta del bucket público.
  const { data: logos } = await admin.storage.from("logos").list(tenant.id);
  if (logos?.length) {
    await admin.storage.from("logos").remove(logos.map((o) => `${tenant.id}/${o.name}`));
  }

  await db.from("reportes").delete().eq("tenant_id", tenant.id);
  const { data: perfiles } = await db
    .from("perfiles_usuario")
    .select("id")
    .eq("tenant_id", tenant.id);
  for (const u of perfiles ?? []) await admin.auth.admin.deleteUser(u.id);
  await db.from("areas_tenant").delete().eq("tenant_id", tenant.id);
  const { error } = await db.from("tenants").delete().eq("id", tenant.id);
  if (error) throw new Error(`no se pudo retirar ${p.slug}: ${error.message}`);

  // Las credenciales guardadas de este prospecto ya no abren nada: se retiran
  // para que el archivo no acumule contraseñas de cuentas que no existen.
  const guardadas = leerCredenciales();
  let cambio = false;
  for (const [email, v] of Object.entries(guardadas)) {
    if (v.slug === p.slug) {
      delete guardadas[email];
      cambio = true;
    }
  }
  if (cambio) guardarCredenciales(guardadas);
  log(`  ${p.slug}: retirado (${tenant.id})`);
}

// -----------------------------------------------------------------------------
// Tenant, áreas y logo
// -----------------------------------------------------------------------------
/**
 * Fila de bitácora por `fn_log_evento`, la misma vía que `logEvento()` de la
 * aplicación (lib/bitacora.ts). `authenticated` no tiene INSERT sobre `bitacora`
 * (revocado en 20260704172202_rls_politicas): el `insert` directo que había aquí
 * fallaba en silencio y ningún mockup tiene sus filas de alta (especificación
 * §10, «Hueco conocido de la bitácora de los mockups»). Un fallo no aborta la
 * corrida —el script es idempotente y una segunda no repetiría el alta—, pero
 * se dice con ❌, que el extractor de la corrida cuenta.
 */
async function registrarEvento(db, { tenantId, usuarioId, accion, entidad, entidadId, detalle }) {
  const { error } = await db.rpc("fn_log_evento", {
    p_tenant_id: tenantId,
    p_usuario_id: usuarioId,
    p_accion: accion,
    p_entidad: entidad,
    p_entidad_id: entidadId,
    p_detalle: detalle,
  });
  if (error) console.error(`  ❌ bitácora ${accion}: ${error.message}`);
}

async function asegurarTenant({ db, admin, staffId }, p) {
  const nuevo = [];
  // `vitrina: false` en la entrada apaga la vitrina del Suplemento para este
  // mockup (`tenants.vitrina_habilitada`); sin la clave, queda encendida.
  const vitrina = p.vitrina !== false;

  let { data: tenant } = await db
    .from("tenants")
    .select("id, nombre, es_demo, logo_url, vitrina_habilitada")
    .eq("slug", p.slug)
    .maybeSingle();

  if (!tenant) {
    const { data, error } = await db
      .from("tenants")
      .insert({
        nombre: p.nombre,
        slug: p.slug,
        prefijo_folio: p.prefijo,
        activo: true,
        // Lo que enciende la franja y el pie [DEMO]. Es la única razón por la que
        // este script puede llevar el nombre real de alguien que no es cliente.
        es_demo: true,
        // Apagado: en el mockup la evidencia la carga el área desde su portal,
        // que es lo que el prospecto va a ver hacer a su gente.
        staff_puede_cargar: false,
        vitrina_habilitada: vitrina,
        // Las demostraciones leen sus evidencias (encargo captura sugerida §3);
        // la columna nace apagada para que un cliente real no la herede.
        lectura_evidencias_activa: true,
        // El generador del Suplemento, encendido en las demostraciones (encargo
        // generador a producción §3). Solo al crear: si después el staff lo
        // apaga en /admin/clientes, una nueva corrida no lo vuelve a encender.
        generador_activo: true,
      })
      .select("id, nombre, es_demo, logo_url, vitrina_habilitada")
      .single();
    if (error) throw new Error(`tenant ${p.slug}: ${error.message}`);
    tenant = data;
    nuevo.push("tenant");
    await registrarEvento(db, {
      tenantId: tenant.id,
      usuarioId: staffId,
      accion: "tenant_creado",
      entidad: "tenants",
      entidadId: tenant.id,
      detalle: {
        nombre: p.nombre,
        slug: p.slug,
        prefijo_folio: p.prefijo,
        es_demo: true,
        motivo: "mockup comercial para prospecto (datos ilustrativos)",
      },
    });
  } else if (!tenant.es_demo) {
    throw new Error(
      `${p.slug} existe y NO está marcado como demostración. No se toca: ` +
        "un mockup no puede convivir con un cliente real en el mismo slug."
    );
  } else if (tenant.vitrina_habilitada !== vitrina) {
    // Idempotente también aquí: la entrada manda. Se alinea y se anota.
    const { error } = await db
      .from("tenants")
      .update({ vitrina_habilitada: vitrina })
      .eq("id", tenant.id);
    if (error) throw new Error(`vitrina de ${p.slug}: ${error.message}`);
    tenant.vitrina_habilitada = vitrina;
    nuevo.push(`vitrina ${vitrina ? "encendida" : "apagada"}`);
  }

  // Áreas: solo las que falten (el catálogo puede haberse editado a mano).
  const { data: yaAreas } = await db
    .from("areas_tenant")
    .select("nombre")
    .eq("tenant_id", tenant.id);
  const existentes = new Set((yaAreas ?? []).map((a) => a.nombre));
  const faltan = p.areas.filter((a) => !existentes.has(a));
  if (faltan.length) {
    const { error } = await db.from("areas_tenant").insert(
      faltan.map((nombre) => ({
        tenant_id: tenant.id,
        nombre,
        orden: p.areas.indexOf(nombre),
      }))
    );
    if (error) throw new Error(`áreas ${p.slug}: ${error.message}`);
    nuevo.push(`${faltan.length} área(s)`);
  }

  // Logo: mismo camino que /admin/clientes (bucket público `logos`, la URL
  // pública en `tenants.logo_url`).
  //
  // El objeto se nombra con la HUELLA del archivo, no con un timestamp como en la
  // aplicación. Así "¿cambió el logo?" se responde leyendo el nombre del objeto
  // que ya está guardado: si diseño reemplaza el archivo en logos-demo/, la
  // corrida siguiente lo detecta y lo sustituye sola —sin bandera y sin
  // --rehacer—, y si no cambió no se vuelve a subir. Con un timestamp habría que
  // descargar el objeto y compararlo, o subirlo de nuevo en cada corrida.
  {
    const ruta = path.join(DIR_LOGOS, p.logo);
    if (!fs.existsSync(ruta)) {
      throw new Error(
        `Falta el logo ${p.logo}. Colócalo en logos-demo/ (PNG, JPG, SVG o WebP).`
      );
    }
    const { bytes, ext, tipo, nota } = prepararLogo(ruta);
    const destino = `${tenant.id}/logo-${huella(bytes)}.${ext}`;
    const yaEsElMismo = (tenant.logo_url ?? "").endsWith(`/${destino}`);

    if (!yaEsElMismo) {
      const { error: upErr } = await db.storage
        .from("logos")
        .upload(destino, bytes, { contentType: tipo, upsert: true });
      if (upErr) throw new Error(`logo ${p.slug}: ${upErr.message}`);
      const {
        data: { publicUrl },
      } = db.storage.from("logos").getPublicUrl(destino);
      const { error: updErr } = await db
        .from("tenants")
        .update({ logo_url: publicUrl })
        .eq("id", tenant.id);
      if (updErr) throw new Error(`logo_url ${p.slug}: ${updErr.message}`);

      // El anterior ya no se referencia: se retira para no dejar basura en el
      // bucket, igual que hace la acción de la aplicación.
      const anterior = (tenant.logo_url ?? "").split("/logos/")[1];
      if (anterior && anterior !== destino) {
        await db.storage.from("logos").remove([anterior]);
      }
      nuevo.push(tenant.logo_url ? `logo reemplazado (${nota})` : `logo (${nota})`);
      tenant.logo_url = publicUrl;
    }
  }

  return { tenantId: tenant.id, nuevo };
}

// -----------------------------------------------------------------------------
// Usuarios genéricos.
//
// Nunca cuentas a nombre de personas reales: el prospecto todavía no es cliente y
// nadie de su equipo consintió tener un usuario aquí. Por área va un usuario
// numerado; además, un jefe de área (para que se vea la doble verificación) y un
// administrador del cliente (que es quien ve el panel, la matriz y el Excel — el
// lado que más se enseña en una reunión).
// -----------------------------------------------------------------------------
function plantillaUsuarios(p, areaDelJefe) {
  const cuentas = p.areas.map((area, i) => ({
    email: `usuario${i + 1}@${p.slug}.example`,
    nombre: `Usuario ${i + 1} · ${area}`,
    rol: "cliente",
    area,
  }));
  cuentas.push({
    email: `jefe@${p.slug}.example`,
    nombre: `Jefatura · ${areaDelJefe}`,
    rol: "jefe_area",
    area: areaDelJefe,
  });
  cuentas.push({
    email: `admin@${p.slug}.example`,
    nombre: `Administración · ${p.nombre}`,
    rol: "admin_cliente",
    area: null,
  });
  // `auditor: true`: un auditor externo de utilería sobre el mockup, para que el
  // prospecto vea el rol de aseguramiento desde dentro (solo lectura, comenta,
  // descarga). Sin área: el auditor ve el tenant entero.
  if (p.auditor) {
    cuentas.push({
      email: `auditor@${p.slug}.example`,
      nombre: `Auditoría externa · ${p.nombre}`,
      rol: "auditor",
      area: null,
    });
  }
  return cuentas;
}

async function asegurarUsuarios({ db, admin, staffId }, p, tenantId, areaDelJefe) {
  const guardadas = leerCredenciales();
  const credenciales = [];
  for (const c of plantillaUsuarios(p, areaDelJefe)) {
    const { data: ya } = await db
      .from("perfiles_usuario")
      .select("id, rol, area")
      .eq("email", c.email)
      .maybeSingle();
    if (ya) {
      credenciales.push({
        ...c,
        password: guardadas[c.email]?.password ?? null,
        existente: true,
      });
      continue;
    }
    const password = passwordFuerte();
    const { data: creado, error } = await admin.auth.admin.createUser({
      email: c.email,
      password,
      email_confirm: true,
      user_metadata: { nombre: c.nombre },
    });
    if (error) throw new Error(`cuenta ${c.email}: ${error.message}`);
    const { error: pErr } = await db.from("perfiles_usuario").insert({
      id: creado.user.id,
      tenant_id: tenantId,
      rol: c.rol,
      area: c.area,
      nombre: c.nombre,
      email: c.email,
      activo: true,
    });
    if (pErr) throw new Error(`perfil ${c.email}: ${pErr.message}`);
    await registrarEvento(db, {
      tenantId,
      usuarioId: staffId,
      accion: "usuario_creado",
      entidad: "perfiles_usuario",
      entidadId: creado.user.id,
      detalle: { nombre: c.nombre, email: c.email, rol: c.rol, area: c.area },
    });
    credenciales.push({ ...c, password, existente: false });
    guardadas[c.email] = { password, rol: c.rol, area: c.area, slug: p.slug };
    guardarCredenciales(guardadas);
  }
  return credenciales;
}

// -----------------------------------------------------------------------------
// Reporte desde la plantilla, con las áreas traducidas al catálogo del cliente.
// -----------------------------------------------------------------------------
async function elegirPlantilla({ db }) {
  const { data: plantillas } = await db
    .from("plantillas")
    .select("id, nombre")
    .order("created_at", { ascending: false });
  const conRubros = [];
  for (const pl of plantillas ?? []) {
    const { count } = await db
      .from("plantilla_solicitudes")
      .select("id", { count: "exact", head: true })
      .eq("plantilla_id", pl.id)
      .not("rubro_taxonomia", "is", null);
    if ((count ?? 0) > 0) conRubros.push({ ...pl, rubros: count });
  }
  if (!conRubros.length) {
    throw new Error(
      "No hay ninguna plantilla con rubros de taxonomía. Guarda una desde el " +
        "reporte demo (/admin/plantillas → 'Guardar desde un reporte') primero."
    );
  }
  for (const nombre of PLANTILLAS_PREFERIDAS) {
    const m = conRubros.find((x) => x.nombre === nombre);
    if (m) return m;
  }
  return conRubros.sort((a, b) => b.rubros - a.rubros)[0];
}

/** Área de este cliente para una solicitud de la plantilla. */
function areaDe(p, item) {
  for (const m of p.mueve ?? []) {
    if (m.re.test(item.titulo)) return m.area;
  }
  const destino = p.mapa[item.area_asignada];
  if (!destino) {
    throw new Error(
      `La plantilla trae el área "${item.area_asignada}" y ${p.slug} no la traduce. ` +
        "Agrégala al `mapa` del prospecto: sin área, la solicitud no le llega a nadie."
    );
  }
  return destino;
}

const PRESETS_RECORDATORIO = [7, 1];

/**
 * Área de ESTE cliente donde cae la solicitud que lleva visto bueno — y por tanto
 * dónde tiene que estar su jefe. Se resuelve leyendo la plantilla en vez de
 * escribirla en la config: cambiar la escena no debe obligar a tocar tres lugares.
 */
async function areaDelJefeDe({ db }, p) {
  const escenaVb = ESCENA.find((e) => e.vistoBueno);
  if (!escenaVb) throw new Error("ESCENA no tiene ninguna entrada con visto bueno.");
  const { data: items } = await db
    .from("plantilla_solicitudes")
    .select("titulo, area_asignada")
    .order("orden");
  const item = (items ?? []).find((it) => escenaVb.re.test(it.titulo));
  if (!item) {
    throw new Error(
      `Ninguna solicitud de la plantilla empata con ${escenaVb.re} (la del visto bueno).`
    );
  }
  return areaDe(p, item);
}

/** Recordatorios por omisión y mapeo a datapoints de una solicitud clonada. Solo agrega lo que falte. */
async function completarAccesorios(db, solicitudId, it) {
  const { data: rec, error: rLeer } = await db
    .from("solicitudes_recordatorios")
    .select("dias_antes")
    .eq("solicitud_id", solicitudId);
  if (rLeer) throw new Error(`recordatorios "${it.titulo.slice(0, 40)}": ${rLeer.message}`);
  const yaRec = new Set((rec ?? []).map((r) => r.dias_antes));
  const faltanRec = PRESETS_RECORDATORIO.filter((d) => !yaRec.has(d));
  if (faltanRec.length) {
    const { error } = await db
      .from("solicitudes_recordatorios")
      .insert(faltanRec.map((dias_antes) => ({ solicitud_id: solicitudId, dias_antes, activo: true })));
    if (error) throw new Error(`recordatorios "${it.titulo.slice(0, 40)}": ${error.message}`);
  }
  const dps = (it.datapoint_ids ?? []).filter(Boolean);
  if (!dps.length) return;
  const { data: map, error: mLeer } = await db
    .from("mapeo_solicitud_datapoint")
    .select("datapoint_id")
    .eq("solicitud_id", solicitudId);
  if (mLeer) throw new Error(`mapeo "${it.titulo.slice(0, 40)}": ${mLeer.message}`);
  const yaMap = new Set((map ?? []).map((m) => m.datapoint_id));
  const faltanMap = dps.filter((d) => !yaMap.has(d));
  if (faltanMap.length) {
    const { error } = await db
      .from("mapeo_solicitud_datapoint")
      .insert(faltanMap.map((datapoint_id) => ({ solicitud_id: solicitudId, datapoint_id })));
    if (error) throw new Error(`mapeo "${it.titulo.slice(0, 40)}": ${error.message}`);
  }
}

/** ¿El reporte ya tiene su fila `reporte_creado_desde_plantilla` en la bitácora? */
async function tieneFilaDeClonado(db, reporteId, slug) {
  const { data, error } = await db
    .from("bitacora")
    .select("id")
    .eq("accion", "reporte_creado_desde_plantilla")
    .eq("entidad_id", reporteId)
    .limit(1);
  if (error) throw new Error(`bitácora del reporte ${slug}: ${error.message}`);
  return (data ?? []).length > 0;
}

/**
 * Con --completar-reporte, ANTES de escribir nada: el mockup y su reporte existen y
 * el reporte no tiene la fila de clonado. Si algo de eso falla, se detiene.
 */
async function revisarCompletarReporte({ db }, p) {
  const alto = (m) => {
    console.error(`\n❌ --completar-reporte (${p.slug}): ${m} No se escribió nada.\n`);
    process.exit(2);
  };
  const { data: t } = await db.from("tenants").select("id, es_demo").eq("slug", p.slug).maybeSingle();
  if (!t) alto("el mockup no existe; sin reporte no hay nada que completar.");
  if (!t.es_demo) alto("el tenant no es de demostración.");
  const { data: r } = await db
    .from("reportes")
    .select("id")
    .eq("tenant_id", t.id)
    .eq("ejercicio", REPORTE.ejercicio)
    .maybeSingle();
  if (!r) alto(`no tiene reporte ${REPORTE.ejercicio}.`);
  if (await tieneFilaDeClonado(db, r.id, p.slug)) {
    alto("el reporte ya tiene su fila reporte_creado_desde_plantilla: su clonado terminó.");
  }
}

/**
 * Reporte desde la plantilla.
 *
 * Si el reporte ya existe, NO se toca (como siempre). La única excepción es
 * `--completar-reporte --solo <slug>`, que se pide a mano para reparar un clonado
 * interrumpido (caso GIS en staging, 2/12/2026: un `fetch failed` en la solicitud
 * 27 de 37). Entonces se clonan las solicitudes de la plantilla cuyo título no
 * está, se reponen los recordatorios y el mapeo que falten en las que sí están
 * (la última pudo quedar insertada sin ellos) y se escribe la fila de bitácora.
 *
 * Por qué con bandera y no por la falta de la fila de bitácora: los 19 mockups
 * creados antes del 6/10/2026 NO tienen `reporte_creado_desde_plantilla` aunque su
 * clonado terminó (especificación §10, «Hueco conocido de la bitácora de los
 * mockups»), y sus solicitudes pudieron editarse o borrarse a mano. La falta de la
 * fila no distingue un clonado cortado de un mockup viejo; quien corre el script sí.
 */
async function asegurarReporte(ctx, p, tenantId) {
  const { db } = ctx;
  const { data: ya, error: yaErr } = await db
    .from("reportes")
    .select("id")
    .eq("tenant_id", tenantId)
    .eq("ejercicio", REPORTE.ejercicio)
    .maybeSingle();
  if (yaErr) throw new Error(`reporte ${p.slug}: ${yaErr.message}`);

  let existentes = [];
  if (ya) {
    const { data: sols, error: sErr } = await db.from("solicitudes").select("id, titulo").eq("reporte_id", ya.id);
    if (sErr) throw new Error(`solicitudes del reporte ${p.slug}: ${sErr.message}`);
    if (!COMPLETAR_REPORTE) {
      return { reporteId: ya.id, clonadas: 0, existentes: (sols ?? []).length, plantilla: null, completado: false };
    }
    // Ya revisado antes de escribir nada (revisarCompletarReporte); se repite por si
    // otra corrida lo completó entre tanto.
    if (await tieneFilaDeClonado(db, ya.id, p.slug)) {
      throw new Error(`--completar-reporte (${p.slug}): el reporte ya tiene su fila reporte_creado_desde_plantilla.`);
    }
    existentes = sols ?? [];
  } else if (COMPLETAR_REPORTE) {
    throw new Error(`--completar-reporte (${p.slug}): no hay reporte ${REPORTE.ejercicio} que completar.`);
  }

  const plantilla = await elegirPlantilla(ctx);
  const { data: items, error: itErr } = await db
    .from("plantilla_solicitudes")
    .select(
      "titulo, descripcion, area_asignada, es_cuantitativa, unidad_esperada, orden, datapoint_ids, rubro_taxonomia"
    )
    .eq("plantilla_id", plantilla.id)
    .order("orden", { ascending: true });
  if (itErr) throw new Error(`plantilla: ${itErr.message}`);

  let reporteId = ya?.id;
  if (!reporteId) {
    const { data: reporte, error: rErr } = await db
      .from("reportes")
      .insert({
        tenant_id: tenantId,
        nombre: REPORTE.nombre,
        ejercicio: REPORTE.ejercicio,
        // Primer año de aplicación, como los demás reportes de demostración
        // (migración 20261005130100). Sin año, el generador responde 422.
        anio_adopcion: REPORTE.ejercicio,
        estado: "activo",
      })
      .select("id")
      .single();
    if (rErr) throw new Error(`reporte ${p.slug}: ${rErr.message}`);
    reporteId = reporte.id;
  }

  // Responsable por área: el usuario del área. Sin responsable la solicitud no se
  // puede enviar y el mockup mostraría "sin asignar" en toda la matriz.
  const { data: usuarios } = await db
    .from("perfiles_usuario")
    .select("id, area, rol")
    .eq("tenant_id", tenantId)
    .eq("rol", "cliente");
  const responsablePorArea = new Map((usuarios ?? []).map((u) => [u.area, u.id]));

  const porTitulo = new Map(existentes.map((s) => [s.titulo, s.id]));
  let clonadas = 0;
  for (const it of items ?? []) {
    const yaEsta = porTitulo.get(it.titulo);
    if (yaEsta) {
      await completarAccesorios(db, yaEsta, it);
      continue;
    }
    const area = areaDe(p, it);
    const enEscena = ESCENA.find((e) => e.re.test(it.titulo));
    const { data: nueva, error: sErr } = await db
      .from("solicitudes")
      .insert({
        reporte_id: reporteId,
        titulo: it.titulo,
        descripcion: it.descripcion,
        area_asignada: area,
        es_cuantitativa: it.es_cuantitativa,
        unidad_esperada: it.unidad_esperada,
        orden: it.orden,
        rubro_taxonomia: it.rubro_taxonomia,
        responsable_cliente_id: responsablePorArea.get(area) ?? null,
        fecha_limite: enDias(enEscena?.dias ?? DIAS_LIMITE_RESTO),
      })
      .select("id")
      .single();
    if (sErr) throw new Error(`solicitud "${it.titulo.slice(0, 40)}": ${sErr.message}`);
    clonadas += 1;
    await completarAccesorios(db, nueva.id, it);
  }

  const completado = Boolean(ya);
  await registrarEvento(db, {
    tenantId,
    usuarioId: ctx.staffId,
    accion: "reporte_creado_desde_plantilla",
    entidad: "reportes",
    entidadId: reporteId,
    detalle: {
      nombre: REPORTE.nombre,
      ejercicio: REPORTE.ejercicio,
      plantilla: plantilla.nombre,
      plantilla_id: plantilla.id,
      solicitudes: existentes.length + clonadas,
      fallidas: 0,
      // Completado tras un clonado interrumpido: cuántas había y cuántas se agregaron.
      ...(completado ? { completado: true, existentes: existentes.length, clonadas } : {}),
    },
  });

  return { reporteId, clonadas, existentes: existentes.length, plantilla: plantilla.nombre, completado };
}

// -----------------------------------------------------------------------------
// La evidencia ilustrativa: un PDF de una página que se explica solo.
//
// Se genera en vez de traer un archivo del repo para que diga de qué solicitud es
// y de quién NO son sus datos. Si alguien lo descarga y lo ve fuera de contexto,
// el documento mismo lo aclara.
// -----------------------------------------------------------------------------
async function pdfIlustrativo({ tenant, titulo, area, valor, unidad, ejercicio }) {
  const doc = await PDFDocument.create();
  const pagina = doc.addPage([612, 792]); // carta
  const sans = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const tinta = rgb(0.13, 0.14, 0.15);
  const teal = rgb(0.05, 0.4, 0.4);
  const gris = rgb(0.45, 0.45, 0.45);

  let y = 720;
  const linea = (texto, { font = sans, size = 11, color = tinta, salto = 16 } = {}) => {
    // Ajuste a lo ancho de la caja de texto (no hay layout automático en pdf-lib).
    const max = 500;
    const palabras = String(texto).split(" ");
    let actual = "";
    for (const w of palabras) {
      const prueba = actual ? `${actual} ${w}` : w;
      if (font.widthOfTextAtSize(prueba, size) > max) {
        pagina.drawText(actual, { x: 56, y, size, font, color });
        y -= salto;
        actual = w;
      } else {
        actual = prueba;
      }
    }
    if (actual) {
      pagina.drawText(actual, { x: 56, y, size, font, color });
      y -= salto;
    }
  };

  linea("EVIDENCIA ILUSTRATIVA", { font: bold, size: 9, color: teal, salto: 22 });
  linea(tenant, { font: bold, size: 20, salto: 26 });
  linea(`${REPORTE.nombre} · ejercicio ${ejercicio}`, { size: 11, color: gris, salto: 28 });
  linea(titulo, { font: bold, size: 13, salto: 20 });
  linea(`Área responsable: ${area}`, { size: 11, color: gris, salto: 28 });
  if (valor == null) {
    linea("Entrega cualitativa", { font: bold, size: 10, color: teal, salto: 18 });
    linea(
      "Este requerimiento se atiende con documento, no con cifra: la plataforma " +
        "guarda el archivo y su versión, y la revisión se hace sobre el contenido.",
      { size: 11, salto: 15 }
    );
    y -= 14;
  } else {
    linea("Dato entregado", { font: bold, size: 10, color: teal, salto: 18 });
    linea(`${fmt(valor)} ${unidad}`, { font: bold, size: 22, salto: 30 });
  }
  linea(
    "Este documento es un ejemplo de la plataforma TRACELINE, generado para mostrar " +
      "cómo se ve una entrega de información dentro del proceso de recabado.",
    { size: 10, color: gris, salto: 14 }
  );
  y -= 8;
  linea(
    `El contenido es ilustrativo y NO corresponde a información de ${tenant}. ` +
      "No debe usarse, citarse ni reportarse.",
    { font: bold, size: 10, color: tinta, salto: 14 }
  );

  pagina.drawText("Documento de demostración — datos ilustrativos", {
    x: 56,
    y: 56,
    size: 8,
    font: sans,
    color: gris,
  });
  return Buffer.from(await doc.save());
}

// -----------------------------------------------------------------------------
// El estado escénico.
//
// El orden NO es negociable y es el mismo del seed y del import de GCARSO:
// evidencia → captura → visto bueno → observación → estados finales. Los triggers
// de Fase 2 reabren una solicitud validada y revocan el visto bueno en cuanto
// entra evidencia nueva; fijar el estado antes lo perdería.
// -----------------------------------------------------------------------------
async function montarEscena(ctx, p, { tenantId, reporteId, areaDelJefe }) {
  const { db, admin } = ctx;
  const hechos = { evidencias: 0, capturas: 0, vb: 0, observaciones: 0, estados: {} };

  const { data: sols } = await db
    .from("solicitudes")
    .select("id, titulo, area_asignada, estado, unidad_esperada, responsable_cliente_id")
    .eq("reporte_id", reporteId)
    .order("orden");

  // Sesiones de los usuarios del área: la evidencia la carga QUIEN la tiene, no
  // el staff. Es lo que el prospecto va a ver hacer a su gente, y con
  // `staff_puede_cargar = false` la base lo exige de todas formas.
  const sesiones = new Map();
  const sesionDe = async (email, password) => {
    if (!sesiones.has(email)) sesiones.set(email, await sesion(email, password));
    return sesiones.get(email);
  };

  const pendientes = [];
  for (const e of ESCENA) {
    const sol = (sols ?? []).find((s) => e.re.test(s.titulo));
    if (!sol) {
      log(`  ⚠️  escena: falta en el reporte de ${p.slug} la solicitud ${e.re}`);
      continue;
    }
    pendientes.push({ ...e, valor: valorEscena(p, e), sol });
  }

  // 1. Todas a `solicitado`: es el punto de partida del proceso (ya se le pidió
  //    al área). El botón de enviar no sirve aquí porque estas cuentas son
  //    @example y el envío se omite a propósito, así que el estado no avanzaría.
  const { error: solErr } = await db
    .from("solicitudes")
    .update({ estado: "solicitado" })
    .eq("reporte_id", reporteId)
    .eq("estado", "pendiente");
  if (solErr) throw new Error(`estado solicitado ${p.slug}: ${solErr.message}`);

  // 2. Entregas: evidencia + captura, con la sesión del usuario del área.
  for (const e of pendientes) {
    const { count: yaHay } = await db
      .from("evidencias")
      .select("id", { count: "exact", head: true })
      .eq("solicitud_id", e.sol.id);
    if ((yaHay ?? 0) > 0) continue; // ya montada en una corrida anterior

    const cuenta = ctx.credencialesPorArea.get(e.sol.area_asignada);
    if (!cuenta?.password) {
      throw new Error(
        `No hay contraseña conocida del usuario de "${e.sol.area_asignada}" (${p.slug}). ` +
          `No está en ${path.relative(RAIZ, CRED_FILE)}: corre con --rehacer.`
      );
    }
    const usuario = await sesionDe(cuenta.email, cuenta.password);

    const cuerpo = await pdfIlustrativo({
      tenant: p.nombre,
      titulo: e.sol.titulo,
      area: e.sol.area_asignada,
      valor: e.valor,
      unidad: e.unidad,
      ejercicio: REPORTE.ejercicio,
    });
    const nombreArchivo = `Evidencia ilustrativa — ${e.sol.area_asignada}.pdf`;
    // Misma forma de ruta que el portal: {tenant}/{solicitud}/{ts}-{nombre seguro}.
    const ruta = `${tenantId}/${e.sol.id}/${Date.now()}-${nombreSeguro(nombreArchivo)}`;
    const { error: upErr } = await usuario.db.storage
      .from("evidencias")
      .upload(ruta, cuerpo, { contentType: "application/pdf", upsert: true });
    if (upErr) throw new Error(`storage ${p.slug}/${e.sol.titulo}: ${upErr.message}`);

    const { data: ev, error: evErr } = await usuario.db
      .from("evidencias")
      .insert({
        solicitud_id: e.sol.id,
        archivo_path: ruta,
        nombre_original: nombreArchivo,
        periodo_cubierto: String(REPORTE.ejercicio),
        area_origen: e.sol.area_asignada,
        subido_por: usuario.id,
        notas: "Documento ilustrativo de demostración. No contiene información real.",
      })
      .select("id")
      .single();
    if (evErr) throw new Error(`evidencia ${p.slug}/${e.sol.titulo}: ${evErr.message}`);
    hechos.evidencias += 1;

    // Sin cifra no hay captura: una entrega cualitativa se respalda con el
    // documento y nada más. Inventarle un número sería peor que dejarlo vacío.
    if (e.valor == null) continue;

    const { error: capErr } = await usuario.db.from("capturas_valor").insert({
      solicitud_id: e.sol.id,
      evidencia_id: ev.id,
      valor: e.valor,
      unidad: e.unidad,
      periodo: String(REPORTE.ejercicio),
      capturado_por: usuario.id,
      confirmado: true,
      justificacion: `Cifra ilustrativa de demostración. No corresponde a información de ${p.nombre}.`,
    });
    if (capErr) throw new Error(`captura ${p.slug}/${e.sol.titulo}: ${capErr.message}`);
    hechos.capturas += 1;
  }

  // 3. Visto bueno del área: con la sesión del JEFE, que es quien puede darlo
  //    (fn_es_jefe_de_area). Hacerlo con service_role saltaría justo la regla que
  //    se quiere mostrar funcionando.
  const conVb = pendientes.find((e) => e.vistoBueno);
  if (conVb) {
    if (conVb.sol.area_asignada !== areaDelJefe) {
      throw new Error(
        `El visto bueno toca a "${conVb.sol.area_asignada}" y el jefe se creó en ` +
          `"${areaDelJefe}". Revisa el mapa de áreas del prospecto.`
      );
    }
    const { data: estado } = await db
      .from("solicitudes")
      .select("vb_area_por")
      .eq("id", conVb.sol.id)
      .single();
    if (!estado?.vb_area_por) {
      const jefe = ctx.credenciales.find((c) => c.rol === "jefe_area");
      if (!jefe?.password) {
        throw new Error(
          `No hay contraseña conocida del jefe de área de ${p.slug}. No está en ${path.relative(RAIZ, CRED_FILE)}: corre con --rehacer.`
        );
      }
      const sJefe = await sesionDe(jefe.email, jefe.password);
      // El trigger calcula quién firma y cuándo; el valor que se manda solo tiene
      // que ser no nulo.
      const { error } = await sJefe.db
        .from("solicitudes")
        .update({ vb_area_por: sJefe.id, vb_area_fecha: new Date().toISOString() })
        .eq("id", conVb.sol.id);
      if (error) throw new Error(`visto bueno ${p.slug}: ${error.message}`);
      hechos.vb += 1;
    }
  }

  // 4. Observación abierta: la escribe el staff (la solicitud es de origen
  //    'irstrat', así que es su lado el que observa).
  const conObs = pendientes.find((e) => e.observacion);
  if (conObs) {
    const { count } = await db
      .from("comentarios")
      .select("id", { count: "exact", head: true })
      .eq("solicitud_id", conObs.sol.id)
      .eq("es_observacion", true);
    if ((count ?? 0) === 0) {
      const { error } = await db.from("comentarios").insert({
        solicitud_id: conObs.sol.id,
        autor_id: ctx.staffId,
        contenido: conObs.observacion,
        es_observacion: true,
      });
      if (error) throw new Error(`observación ${p.slug}: ${error.message}`);
      hechos.observaciones += 1;
    }
  }

  // 5. Estados finales, AL FINAL.
  for (const e of pendientes) {
    const { error } = await db
      .from("solicitudes")
      .update({ estado: e.estado })
      .eq("id", e.sol.id);
    if (error) throw new Error(`estado ${p.slug}/${e.sol.titulo}: ${error.message}`);
  }

  const { data: finales } = await db
    .from("solicitudes")
    .select("estado")
    .eq("reporte_id", reporteId);
  for (const s of finales ?? []) {
    hechos.estados[s.estado] = (hechos.estados[s.estado] ?? 0) + 1;
  }
  return hechos;
}

// -----------------------------------------------------------------------------
// Orquestación
// -----------------------------------------------------------------------------
async function main() {
  log("\n=== Tenants de demostración para prospectos ===");
  validarCifrasEscena(PROSPECTOS);
  const ctx = await conectar();

  // `alta_real`: el prospecto se retira solo en cuanto su slug es de un cliente real (es_demo = false).
  for (const p of PROSPECTOS.filter((x) => x.alta_real && !x.retirado)) {
    const { data: t } = await ctx.db.from("tenants").select("es_demo").eq("slug", p.slug).maybeSingle();
    if (t && !t.es_demo) p.retirado = p.alta_real;
  }
  // Un prospecto retirado (pasó a cliente real) no se toca: su slug ya es del tenant real.
  for (const p of PROSPECTOS.filter((x) => x.retirado && (!SOLO || x.slug === SOLO))) console.log(`· ${p.slug}: retirado (${p.retirado}); no se toca.`);
  const objetivo = (SOLO ? PROSPECTOS.filter((p) => p.slug === SOLO) : PROSPECTOS).filter((p) => !p.retirado);
  if (!objetivo.length && SOLO && PROSPECTOS.some((p) => p.slug === SOLO && p.retirado)) {
    log("\n✅ Nada que hacer: el prospecto está retirado.");
    return;
  }
  if (!objetivo.length) {
    console.error(`\n❌ No hay ningún prospecto con slug "${SOLO}".`);
    process.exit(2);
  }

  if (COMPLETAR_REPORTE) for (const p of objetivo) await revisarCompletarReporte(ctx, p);

  if (SOLO_LIMPIAR || REHACER) {
    paso(SOLO_LIMPIAR ? "Limpieza" : "Limpieza previa (--rehacer)");
    for (const p of objetivo) await limpiar(ctx, p);
    if (SOLO_LIMPIAR) {
      log("\n✅ Listo (solo limpieza).");
      return;
    }
  }

  const resumen = [];
  for (const p of objetivo) {
    paso(`${p.nombre} (${p.slug})`);

    const { tenantId, nuevo } = await asegurarTenant(ctx, p);
    if (nuevo.length) log(`  alta: ${nuevo.join(", ")}`);

    // El jefe de área va donde cae la solicitud del visto bueno.
    const areaDelJefe = await areaDelJefeDe(ctx, p);

    const credenciales = await asegurarUsuarios(ctx, p, tenantId, areaDelJefe);
    const creadas = credenciales.filter((c) => !c.existente).length;
    log(
      `  usuarios: ${credenciales.length} (${creadas} nuevos, ` +
        `${credenciales.length - creadas} ya existían)`
    );

    ctx.credenciales = credenciales;
    ctx.credencialesPorArea = new Map(
      credenciales.filter((c) => c.rol === "cliente").map((c) => [c.area, c])
    );

    const rep = await asegurarReporte(ctx, p, tenantId);
    log(
      rep.completado
        ? `  reporte ${REPORTE.ejercicio}: completado (tenía ${rep.existentes} solicitudes; ${rep.clonadas} clonadas de "${rep.plantilla}")`
        : rep.clonadas
          ? `  reporte ${REPORTE.ejercicio}: ${rep.clonadas} solicitudes clonadas de "${rep.plantilla}"`
          : `  reporte ${REPORTE.ejercicio}: ya existía (${rep.existentes} solicitudes)`
    );

    const hechos = await montarEscena(ctx, p, {
      tenantId,
      reporteId: rep.reporteId,
      areaDelJefe,
    });
    log(
      `  escena: ${hechos.evidencias} evidencia(s), ${hechos.capturas} captura(s), ` +
        `${hechos.vb} visto(s) bueno(s), ${hechos.observaciones} observación(es)`
    );
    log(
      `  estados: ${Object.entries(hechos.estados)
        .map(([k, v]) => `${v} ${k}`)
        .join(" · ")}`
    );

    resumen.push({ p, tenantId, credenciales, rep, hechos, areaDelJefe });
  }

  // ---------------------------------------------------------------------------
  paso("Resumen");
  // ---------------------------------------------------------------------------
  for (const r of resumen) {
    const total = Object.values(r.hechos.estados).reduce((a, b) => a + b, 0);
    log(`\n  ${r.p.nombre}  ·  ${r.p.slug}  ·  ${r.p.prefijo}  ·  ${r.tenantId}`);
    log(`    áreas: ${r.p.areas.join(" · ")}`);
    log(`    jefe de área en: ${r.areaDelJefe}`);
    log(`    solicitudes: ${total}  (${Object.entries(r.hechos.estados)
      .map(([k, v]) => `${v} ${k}`)
      .join(", ")})`);
    log("    credenciales:");
    for (const c of r.credenciales) {
      const rol = c.rol.padEnd(13);
      log(
        `      ${c.email.padEnd(30)} ${rol} ${
          c.existente ? "(ya existía — contraseña de la corrida anterior)" : c.password
        }`
      );
    }
  }

  log(
    `\n  Las contraseñas quedaron en ${path.relative(RAIZ, CRED_FILE)} (ignorado por git,\n` +
      "  permisos 600). Si el archivo se borra, --rehacer regenera las cuentas.\n"
  );
  log("✅ Listo.\n");
}

main().catch((e) => {
  console.error(`\n❌ ${e.message}\n`);
  process.exit(1);
});
