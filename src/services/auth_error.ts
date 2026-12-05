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
      return "Cerraste la ventana de inicio de sesión antes de completar el proceso.";
    default:
      return "Ocurrió un error inesperado al procesar la autenticación.";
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