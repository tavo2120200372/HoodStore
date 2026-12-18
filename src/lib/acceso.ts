import { isAuthError } from "@supabase/supabase-js";

export type Paso =
  "ingreso" | "registro" | "confirmar" | "recuperar" | "espera" | "cambiar";

export type Datos = {
  nombre: string;
  correo: string;
  clave: string;
  repetida: string;
};

export function validar(paso: Paso, datos: Datos) {
  if (paso === "registro" && !datos.nombre.trim()) return "Escribe tu nombre.";
  if (
    paso !== "cambiar" &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(datos.correo.trim())
  ) {
    return "Escribe un correo electrónico válido.";
  }
  if (paso === "ingreso" && !datos.clave) return "Escribe tu contraseña.";
  if (paso === "registro" || paso === "cambiar") {
    if (datos.clave.length < 8)
      return "Usa al menos 8 caracteres en la contraseña.";
    if (datos.clave !== datos.repetida) return "Las contraseñas no coinciden.";
  }
  return "";
}

export function mensajeError(error: unknown) {
  if (isAuthError(error)) {
    switch (error.code) {
      case "invalid_credentials":
      case "user_not_found":
      case "user_banned":
        return "El correo o la contraseña son incorrectos.";
      case "email_not_confirmed":
        return "Confirma tu correo para iniciar sesión.";
      case "email_exists":
      case "user_already_exists":
        return "No se pudo crear la cuenta. Intenta iniciar sesión o recuperar tu contraseña.";
      case "email_address_invalid":
        return "Revisa la dirección de correo electrónico.";
      case "weak_password":
        return "Elige una contraseña más segura con letras, números y símbolos.";
      case "same_password":
        return "Elige una contraseña distinta a la anterior.";
      case "otp_expired":
      case "otp_disabled":
        return "El enlace es incorrecto o venció. Solicita otro.";
      case "session_expired":
      case "session_not_found":
        return "La sesión venció. Solicita un enlace nuevo.";
      case "signup_disabled":
      case "email_provider_disabled":
        return "El acceso por correo no está habilitado en este momento.";
      case "email_address_not_authorized":
        return "Este correo no está autorizado para recibir mensajes de prueba.";
      case "over_email_send_rate_limit":
      case "over_request_rate_limit":
        return "Hay demasiados intentos. Espera antes de volver a intentarlo.";
    }
    if (error.status === 429)
      return "Espera un momento antes de volver a intentarlo.";
    if (error.status === 0)
      return "Revisa tu conexión a internet e inténtalo de nuevo.";
    if (error.status === 401)
      return "No se pudo validar el acceso. Revisa la configuración del proyecto.";
  }
  return "No se pudo completar la solicitud. Revisa tu conexión e inténtalo de nuevo.";
}
