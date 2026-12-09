// src/services/auth_error.ts
// src/services/auth_error.ts
import { FirebaseError } from "firebase/app";

export function mapFirebaseAuthError(code: string): string {
  switch (code) {
    case "auth/email-already-in-use":
      return "Este correo electrónico ya está registrado. Probá iniciar sesión o usá otro correo.";
    case "auth/invalid-email":
      return "El formato del correo electrónico no es válido.";
    case "auth/weak-password":
      return "La contraseña es muy débil. Usá al menos 8 caracteres, una letra y un número.";
    case "auth/user-not-found":
    case "auth/wrong-password":
    case "auth/invalid-credential":
      return "Correo o contraseña incorrectos. Revisá tus datos.";
    case "auth/network-request-failed":
      return "Error de conexión. Revisá tu internet e intentá de nuevo.";
    case "auth/too-many-requests":
      return "Demasiados intentos fallidos. Esperá un momento antes de volver a intentar.";
    case "auth/popup-closed-by-user":
    case "auth/cancelled-popup-request":
      return "Cerraste la ventana de inicio de sesión antes de completar el proceso.";
    case "auth/popup-blocked":
      return "El navegador bloqueó la ventana emergente de Google. Permití los pop-ups para este sitio.";
    case "auth/unauthorized-domain":
      return "Este dominio no está autorizado en Firebase Authentication (agregalo en Dominios autorizados).";
    case "auth/operation-not-allowed":
      return "El inicio de sesión con Google no está habilitado en Firebase Console.";
    case "auth/account-exists-with-different-credential":
      return "Ya existe una cuenta con ese correo registrada con contraseña. Iniciá sesión con tu correo y clave.";
    default:
      return `Error de autenticación (${code}). Revisá la consola del navegador.`;
  }
}

export function getAuthErrorMessage(err: unknown): string {
  if (err instanceof FirebaseError) {
    return mapFirebaseAuthError(err.code);
  }
  if (err instanceof Error) {
    return err.message;
  }
  return "Ocurrió un error inesperado.";
}