// src/pages/LoginPage.tsx
import { useState, useMemo, type FormEvent, type JSX } from "react";
import { Link, useNavigate } from "react-router-dom";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "../config/firebase";
import { useAuth } from "../contexts/auth/useAuth";
import { getAuthErrorMessage } from "../services/auth_error";
import logoImg from "../assets/logo.png";

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export function LoginPage(): JSX.Element {
  const { signin, signinWithGoogle } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const errors = useMemo(() => {
    const errs: { email?: string; password?: string } = {};

    if (!email.trim()) {
      errs.email = "El correo electrónico es obligatorio.";
    } else if (!EMAIL_REGEX.test(email.trim())) {
      errs.email = "Ingresá un correo electrónico válido.";
    }

    if (!password) {
      errs.password = "La contraseña es obligatoria.";
    }

    return errs;
  }, [email, password]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setHasSubmitted(true);
    setError(null);
    setInfoMessage(null);

    if (Object.keys(errors).length > 0) return;

    setLoading(true);
    try {
      const profile = await signin(email.trim(), password);
      navigate(profile.role === "admin" ? "/admin" : "/", { replace: true });
    } catch (err: unknown) {
      setError(getAuthErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setError(null);
    setInfoMessage(null);
    setLoading(true);
    try {
      const profile = await signinWithGoogle();
      navigate(profile.role === "admin" ? "/admin" : "/", { replace: true });
    } catch (err: any) {
      if (err?.code !== "auth/popup-closed-by-user") {
        setError(getAuthErrorMessage(err));
      }
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    setError(null);
    setInfoMessage(null);

    if (!email.trim()) {
      setError("Ingresá tu correo electrónico arriba para restablecer tu contraseña.");
      return;
    }

    if (!EMAIL_REGEX.test(email.trim())) {
      setError("Ingresá un correo electrónico válido.");
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email.trim());
      setInfoMessage("¡Correo enviado! Revisá tu bandeja de entrada o spam para restablecer tu contraseña.");
    } catch (err: unknown) {
      setError(getAuthErrorMessage(err));
    }
  };

  return (
    <main className="mx-auto flex min-h-[calc(100vh-80px)] max-w-md items-center justify-center px-4 py-10">
      <section className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-md sm:p-8">
        <div className="mb-6 text-center">
          <img src={logoImg} alt="Supermercado Pague Menos" className="mx-auto mb-3 h-14 w-auto object-contain" />
          <h1 className="text-2xl font-extrabold text-[var(--text)]">Iniciar Sesión</h1>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Ingresá con tu cuenta para finalizar tus compras
          </p>
        </div>

        {error && (
          <div
            role="alert"
            className="mb-4 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
          >
            {error}
          </div>
        )}

        {infoMessage && (
          <div
            role="status"
            className="mb-4 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800"
          >
            {infoMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <label className="mb-1 block text-sm font-bold text-[var(--text)]">
              Correo electrónico *
            </label>
            <input
              type="email"
              autoComplete="email"
              placeholder="nombre@correo.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError(null);
              }}
              className={`w-full rounded-xl border bg-[var(--surface-alt)] px-3.5 py-2.5 text-sm text-[var(--text)] outline-none focus:border-[#0066cc] ${
                hasSubmitted && errors.email ? "border-red-500" : "border-[var(--border)]"
              }`}
            />
            {hasSubmitted && errors.email && (
              <p className="mt-1 text-xs font-medium text-red-500">{errors.email}</p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-sm font-bold text-[var(--text)]">
              Contraseña *
            </label>
            <div className="relative flex items-center">
              <input
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                placeholder="Tu contraseña"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError(null);
                }}
                className={`w-full rounded-xl border bg-[var(--surface-alt)] px-3.5 py-2.5 pr-11 text-sm text-[var(--text)] outline-none focus:border-[#0066cc] ${
                  hasSubmitted && errors.password ? "border-red-500" : "border-[var(--border)]"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 cursor-pointer text-base"
                title={showPassword ? "Ocultar contraseña" : "Ver contraseña"}
              >
                {showPassword ? "👁️" : "👁️‍🗨️"}
              </button>
            </div>

            {hasSubmitted && errors.password && (
              <p className="mt-1 text-xs font-medium text-red-500">{errors.password}</p>
            )}

            <div className="mt-1.5 text-right">
              <button
                type="button"
                onClick={handleForgotPassword}
                className="cursor-pointer text-xs font-semibold text-[#0066cc] hover:underline"
              >
                ¿Olvidaste tu contraseña?
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full cursor-pointer rounded-xl bg-[#0066cc] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#0052a3] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Iniciando sesión..." : "Iniciar sesión"}
          </button>

          <div className="relative my-3 flex items-center justify-center">
            <span className="w-full border-t border-[var(--border)]" />
            <span className="bg-[var(--surface)] px-3 text-xs text-[var(--text-muted)]">o</span>
            <span className="w-full border-t border-[var(--border)]" />
          </div>

          <button
            type="button"
            disabled={loading}
            onClick={handleGoogle}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-4 py-2.5 text-sm font-bold text-[var(--text)] transition-colors hover:border-[#0066cc] disabled:opacity-50"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18c-.75 1.49-1.18 3.16-1.18 4.94s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335" />
            </svg>
            Continuar con Google
          </button>
        </form>

        <footer className="mt-6 border-t border-[var(--border)] pt-4 text-center text-sm text-[var(--text-muted)]">
          ¿No tenés cuenta?{" "}
          <Link to="/register" className="font-bold text-[#0066cc] hover:underline">
            Registrate gratis
          </Link>
        </footer>
      </section>
    </main>
  );
}