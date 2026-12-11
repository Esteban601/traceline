import type { Tono } from "@/lib/estados";
import { ESTADO_META, type EstadoSolicitud } from "@/lib/estados";

// =============================================================================
// Presentación de la bitácora (timeline de solicitud y vista global). Mapea cada
// acción a una etiqueta legible y un tono, y arma un resumen a partir del detalle.
// La bitácora es la fuente de verdad; aquí solo se le da forma editorial.
// =============================================================================

export const ACCION_META: Record<string, { label: string; tono: Tono }> = {
  evidencia_creada: { label: "Evidencia cargada", tono: "azul" },
  captura_creada: { label: "Valor capturado", tono: "azul" },
  cambio_estado: { label: "Cambio de estado", tono: "ambar-fuerte" },
  solicitud_enviada: { label: "Solicitud enviada", tono: "ambar-fuerte" },
  recordatorio_enviado: { label: "Recordatorio enviado", tono: "ambar" },
  recordatorio_programado_enviado: { label: "Recordatorio programado enviado", tono: "ambar" },
  aviso_observacion: { label: "Observación notificada", tono: "rojo" },
  aviso_comentario_auditor: { label: "Aviso: comentario del auditor", tono: "ambar" },
  aviso_respuesta_auditor: { label: "Aviso: respuesta al auditor", tono: "ambar" },
  aviso_documento_aprobado: { label: "Aviso: Suplemento aprobado", tono: "ambar" },
  avisos_agrupados: { label: "Avisos agrupados", tono: "ambar" },
  resumen_diario: { label: "Resumen diario", tono: "ambar" },
  preferencia_resumen_diario: { label: "Preferencia de resumen diario", tono: "gris" },
  solicitud_creada: { label: "Solicitud creada", tono: "verde" },
  solicitud_editada: { label: "Solicitud editada", tono: "gris" },
  solicitud_eliminada: { label: "Solicitud eliminada", tono: "rojo" },
  solicitud_reasignada: { label: "Solicitud reasignada de área", tono: "ambar" },
  usuario_creado: { label: "Usuario creado", tono: "verde" },
  usuario_desactivado: { label: "Usuario desactivado", tono: "rojo" },
  usuario_reactivado: { label: "Usuario reactivado", tono: "verde" },
  usuario_trasladado: { label: "Usuario trasladado de emisora", tono: "ambar" },
  precarga_irstrat: { label: "Precarga por IRStrat", tono: "azul" },
  plantilla_creada: { label: "Plantilla creada", tono: "verde" },
  reporte_creado_desde_plantilla: { label: "Reporte creado", tono: "verde" },
  reporte_congelado: { label: "Reporte congelado", tono: "gris" },
  registro_creado: { label: "Registro de clima creado", tono: "verde" },
  registro_editado: { label: "Registro de clima editado", tono: "gris" },
  registro_desactivado: { label: "Registro de clima desactivado", tono: "rojo" },
  registro_reactivado: { label: "Registro de clima reactivado", tono: "verde" },
  registro_valores_capturados: { label: "Valores de clima capturados", tono: "azul" },
  objetivo_creado: { label: "Objetivo creado", tono: "verde" },
  objetivo_editado: { label: "Objetivo editado", tono: "gris" },
  objetivo_desactivado: { label: "Objetivo desactivado", tono: "rojo" },
  objetivo_reactivado: { label: "Objetivo reactivado", tono: "verde" },
  cuestionario_respondido: { label: "Cuestionario respondido", tono: "azul" },
  tenant_creado: { label: "Cliente dado de alta", tono: "verde" },
  tenant_desactivado: { label: "Cliente desactivado", tono: "rojo" },
  tenant_reactivado: { label: "Cliente reactivado", tono: "verde" },
  tenant_renombrado: { label: "Cliente renombrado", tono: "gris" },
  tenant_logo_actualizado: { label: "Logo actualizado", tono: "gris" },
  tenant_logo_eliminado: { label: "Logo eliminado", tono: "gris" },
  tenant_carga_staff_habilitada: {
    label: "IRStrat habilitó la carga de evidencia para este cliente",
    tono: "ambar-fuerte",
  },
  tenant_carga_staff_deshabilitada: {
    label: "IRStrat deshabilitó la carga de evidencia para este cliente",
    tono: "gris",
  },
  tenant_lectura_evidencias_habilitada: { label: "Lectura de evidencias encendida para este cliente", tono: "ambar-fuerte" },
  tenant_lectura_evidencias_deshabilitada: { label: "Lectura de evidencias apagada para este cliente", tono: "gris" },
  tenant_generador_habilitado: { label: "Generador del suplemento encendido para este cliente", tono: "ambar-fuerte" },
  tenant_generador_deshabilitado: { label: "Generador del suplemento apagado para este cliente", tono: "gris" },
  sugerencia_generada: { label: "La plataforma propuso una captura", tono: "azul" },
  sugerencia_confirmada: { label: "Sugerencia confirmada", tono: "verde" },
  sugerencia_corregida: { label: "Sugerencia corregida", tono: "ambar" },
  sugerencia_rechazada: { label: "Sugerencia rechazada", tono: "gris" },
  area_creada: { label: "Área creada", tono: "verde" },
  area_editada: { label: "Área editada", tono: "gris" },
  area_desactivada: { label: "Área desactivada", tono: "rojo" },
  area_reactivada: { label: "Área reactivada", tono: "verde" },
  invitacion_creada: { label: "Invitación generada", tono: "ambar" },
  invitacion_usada: { label: "Invitación canjeada", tono: "verde" },
  vb_area_dado: { label: "Visto bueno del área", tono: "verde" },
  vb_area_retirado: { label: "Visto bueno del área retirado", tono: "ambar-fuerte" },
  vb_area_revocado: { label: "Visto bueno revocado por evidencia nueva", tono: "ambar-fuerte" },
  solicitud_difundida: { label: "Solicitud difundida a varias áreas", tono: "ambar-fuerte" },
  solicitud_declinada: { label: "El área declaró que no le corresponde", tono: "gris" },
  solicitud_retomada: { label: "El área retomó la solicitud", tono: "azul" },
  copia_desactivada: { label: "Copia de la difusión retirada", tono: "gris" },
};

export function accionMeta(accion: string): { label: string; tono: Tono } {
  return ACCION_META[accion] ?? { label: accion, tono: "gris" };
}

/**
 * TIPOS DE EVENTO de la bitácora, para el filtro de la vista global y para la
 * etiqueta de cada renglón.
 *
 * El `value` es el nombre de la tabla —así lo guarda `bitacora.entidad`— y la
 * etiqueta está en el idioma de quien lee, no en el del esquema: quien audita
 * busca "cifras reportadas", no `capturas_valor`. El orden es el del flujo de
 * trabajo (lo que se pide, lo que llega, lo que se avisa) y no alfabético.
 */
export const ENTIDADES: { value: string; label: string }[] = [
  { value: "solicitudes", label: "Solicitudes" },
  { value: "evidencias", label: "Evidencias" },
  { value: "capturas_valor", label: "Cifras reportadas" },
  { value: "correo", label: "Correos enviados" },
  { value: "reportes", label: "Reportes" },
  { value: "plantillas", label: "Plantillas de checklist" },
  { value: "registros_clima", label: "Registros de clima" },
  { value: "objetivos", label: "Objetivos" },
  { value: "cuestionarios_respuestas", label: "Cuestionarios" },
  { value: "perfiles_usuario", label: "Usuarios" },
  { value: "areas_tenant", label: "Áreas del cliente" },
  { value: "invitaciones", label: "Invitaciones de acceso" },
  { value: "tenants", label: "Clientes" },
];

type Detalle = Record<string, unknown> | null;

function s(detalle: Detalle, k: string): string | null {
  const v = detalle?.[k];
  return typeof v === "string" ? v : null;
}
function n(detalle: Detalle, k: string): number | null {
  const v = detalle?.[k];
  return typeof v === "number" ? v : null;
}
function limpiar(v: string | null): string | null {
  return v ? v.replace(/\[DEMO\]\s*/i, "").trim() : null;
}

const estadoLabel = (e: string | null): string =>
  e && e in ESTADO_META ? ESTADO_META[e as EstadoSolicitud].label : (e ?? "—");

/** Resumen legible de una entrada de bitácora a partir de su detalle. */
/** Cómo terminó un correo con `modo` (enviado / omitido / retenido / fallido). */
function resultadoCorreo(detalle: Detalle): string {
  switch (detalle?.modo) {
    case "enviado":
      return "Enviado";
    case "omitido":
      return `Omitido${s(detalle, "motivo") ? `: ${s(detalle, "motivo")}` : ""}`;
    case "retenido":
      return "Retenido por el tope de avisos por hora";
    case "fallido":
      return `NO SE ENVIÓ: ${s(detalle, "error") ?? "sin detalle"}`;
    default:
      return "";
  }
}

export function resumenBitacora(accion: string, detalle: Detalle): string {
  switch (accion) {
    case "cambio_estado":
      return `${estadoLabel(s(detalle, "estado_anterior"))} → ${estadoLabel(
        s(detalle, "estado_nuevo")
      )}`;
    case "evidencia_creada": {
      const v = n(detalle, "version");
      const nombre = s(detalle, "nombre_original");
      return [v != null ? `v${v}` : null, nombre].filter(Boolean).join(" · ") || "Nueva versión";
    }
    case "captura_creada": {
      const valor = n(detalle, "valor");
      const unidad = s(detalle, "unidad");
      return valor != null ? `${valor}${unidad ? ` ${unidad}` : ""}` : "Valor capturado";
    }
    case "solicitud_enviada": {
      const total = n(detalle, "total");
      const nombre = limpiar(s(detalle, "nombre"));
      const base = [nombre, total ? `${total} solicitud(es)` : null].filter(Boolean).join(" · ");
      return detalle?.enviado === false
        ? `${base} · NO SE ENVIÓ: ${s(detalle, "error") ?? "sin detalle"}`
        : base;
    }
    case "recordatorio_enviado":
    case "aviso_observacion": {
      const quien = limpiar(s(detalle, "nombre")) ?? "Notificación por correo";
      // Un intento fallido se registra igual que uno exitoso: si el renglón no lo
      // dijera, un correo que nunca salió se leería como enviado.
      return detalle?.enviado === false
        ? `${quien} · NO SE ENVIÓ: ${s(detalle, "error") ?? "sin detalle"}`
        : quien;
    }
    // Correos del sistema de alertas: una fila por destinatario, con `modo`.
    case "aviso_comentario_auditor":
    case "aviso_respuesta_auditor":
    case "aviso_documento_aprobado":
    case "avisos_agrupados":
    case "resumen_diario":
      return resultadoCorreo(detalle);
    case "recordatorio_programado_enviado":
      // Las filas nuevas traen `modo`; las anteriores, `enviado`.
      return detalle?.modo === "enviado" || detalle?.modo === "omitido" || detalle?.modo === "fallido"
        ? [s(detalle, "titulo"), resultadoCorreo(detalle)].filter(Boolean).join(" · ")
        : (s(detalle, "titulo") ?? "");
    case "preferencia_resumen_diario":
      return detalle?.recibir === false ? "Apagó su resumen diario" : "Encendió su resumen diario";
    case "solicitud_creada":
    case "solicitud_editada":
    case "solicitud_eliminada":
      return limpiar(s(detalle, "titulo")) ?? "";
    case "usuario_creado":
    case "usuario_desactivado":
    case "usuario_reactivado":
      return limpiar(s(detalle, "nombre")) ?? "";
    case "precarga_irstrat": {
      const que = s(detalle, "objeto"), titulo = limpiar(s(detalle, "titulo") ?? s(detalle, "nombre")), fuente = s(detalle, "fuente");
      return [que, titulo, fuente].filter(Boolean).join(" · ");
    }
    case "solicitud_reasignada": {
      const de = s(detalle, "area_anterior"), a = s(detalle, "area");
      return [limpiar(s(detalle, "titulo")), de && a ? `${de} → ${a}` : null].filter(Boolean).join(" · ");
    }
    case "usuario_trasladado": {
      const de = s(detalle, "tenant_origen"), a = s(detalle, "tenant_destino");
      return [limpiar(s(detalle, "nombre")), de && a ? `${de} → ${a}` : null].filter(Boolean).join(" · ");
    }
    case "plantilla_creada": {
      const nombre = s(detalle, "nombre");
      const c = n(detalle, "solicitudes");
      return [nombre, c != null ? `${c} solicitudes` : null].filter(Boolean).join(" · ");
    }
    case "reporte_creado_desde_plantilla":
      return s(detalle, "nombre") ?? "";
    case "reporte_congelado":
      return s(detalle, "nombre") ?? "";
    case "registro_creado":
    case "registro_editado":
    case "registro_desactivado":
    case "registro_reactivado":
      return limpiar(s(detalle, "nombre")) ?? "";
    case "registro_valores_capturados": {
      const ej = n(detalle, "ejercicio");
      return limpiar(s(detalle, "nombre")) ?? (ej != null ? `Ejercicio ${ej}` : "");
    }
    case "objetivo_creado":
    case "objetivo_editado":
    case "objetivo_desactivado":
    case "objetivo_reactivado":
      return limpiar(s(detalle, "nombre")) ?? "";
    case "tenant_creado": {
      const nombre = limpiar(s(detalle, "nombre"));
      const prefijo = s(detalle, "prefijo_folio");
      return [nombre, prefijo].filter(Boolean).join(" · ");
    }
    case "tenant_renombrado": {
      const antes = limpiar(s(detalle, "nombre_anterior"));
      const nombre = limpiar(s(detalle, "nombre"));
      return antes && nombre ? `${antes} → ${nombre}` : nombre ?? "";
    }
    case "tenant_desactivado":
    case "tenant_reactivado":
    case "tenant_logo_actualizado":
    case "tenant_logo_eliminado":
    case "tenant_carga_staff_habilitada":
    case "tenant_carga_staff_deshabilitada":
    case "tenant_lectura_evidencias_habilitada":
    case "tenant_lectura_evidencias_deshabilitada":
    case "tenant_generador_habilitado":
    case "tenant_generador_deshabilitado":
      return limpiar(s(detalle, "nombre")) ?? "";
    case "sugerencia_generada": {
      const estado = s(detalle, "estado");
      return [s(detalle, "tipo") === "texto" ? "extracto" : "cifra", estado === "sin_hallazgo" ? "sin hallazgo" : null,
        n(detalle, "evidencia_version") != null ? `versión ${n(detalle, "evidencia_version")}` : null].filter(Boolean).join(" · ");
    }
    case "sugerencia_confirmada":
    case "sugerencia_corregida":
    case "sugerencia_rechazada": {
      const valor = n(detalle, "valor");
      const unidad = s(detalle, "unidad");
      return [valor != null ? `${valor}${unidad ? ` ${unidad}` : ""}` : null, s(detalle, "periodo"), s(detalle, "motivo")].filter(Boolean).join(" · ");
    }
    case "area_creada":
    case "area_editada":
    case "area_desactivada":
    case "area_reactivada": {
      const nombre = s(detalle, "nombre");
      const anterior = s(detalle, "nombre_anterior");
      return anterior && anterior !== nombre ? `${anterior} → ${nombre}` : (nombre ?? "");
    }
    case "solicitud_difundida": {
      const copias = n(detalle, "copias");
      const areas = detalle?.areas;
      const lista = Array.isArray(areas) ? areas.filter(Boolean).join(", ") : null;
      return [copias != null ? `${copias} áreas` : null, lista].filter(Boolean).join(" · ");
    }
    case "solicitud_declinada":
    case "solicitud_retomada":
    case "copia_desactivada": {
      const area = s(detalle, "area");
      const titulo = limpiar(s(detalle, "titulo"));
      return [area, titulo].filter(Boolean).join(" · ");
    }
    case "vb_area_dado":
    case "vb_area_retirado": {
      const area = s(detalle, "area");
      const titulo = limpiar(s(detalle, "titulo"));
      return [area, titulo].filter(Boolean).join(" · ");
    }
    case "vb_area_revocado": {
      // El motivo es lo que explica una revocación que nadie pidió.
      const v = n(detalle, "version");
      return `Llegó evidencia nueva${v != null ? ` (v${v})` : ""}: el área tiene que volver a revisar`;
    }
    case "invitacion_creada":
    case "invitacion_usada":
      return s(detalle, "email") ?? limpiar(s(detalle, "nombre")) ?? "";
    default:
      return "";
  }
}

/** Justificación de ajuste, si la entrada la trae (evidencia/captura). */
export function justificacionDe(detalle: Detalle): string | null {
  return s(detalle, "justificacion");
}
