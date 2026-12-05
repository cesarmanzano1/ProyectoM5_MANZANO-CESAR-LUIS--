// src/pages/RegisterPage.tsx
import { useState, useMemo, type FormEvent, type ChangeEvent, type JSX } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/auth/useAuth";
import { getAuthErrorMessage } from "../services/auth_error";
import logoImg from "../assets/logo.png";

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export function RegisterPage(): JSX.Element {
  const { signup, signinWithGoogle } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    lastName: "",
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [firebaseError, setFirebaseError] = useState<string | null>(null);
  const [hasSubmitted, setHasSubmitted] = useState(false);

  const passwordCriteria = useMemo(() => {
    const pwd = formData.password;
    return {
      hasMinLength: pwd.length >= 8,
      hasLetter: /[A-Za-z]/.test(pwd),
      hasNumber: /\d/.test(pwd),
    };
  }, [formData.password]);

  const errors = useMemo(() => {
    const errs: { name?: string; lastName?: string; email?: string; password?: string } = {};

    if (!formData.name.trim()) {
      errs.name = "El nombre es obligatorio.";
    } else if (formData.name.trim().length < 2) {
      errs.name = "Mínimo 2 caracteres.";
    }

    if (!formData.lastName.trim()) {
      errs.lastName = "El apellido es obligatorio.";
    } else if (formData.lastName.trim().length < 2) {
      errs.lastName = "Mínimo 2 caracteres.";
    }

    if (!formData.email.trim()) {
      errs.email = "El correo electrónico es obligatorio.";
    } else if (!EMAIL_REGEX.test(formData.email.trim())) {
      errs.email = "Ingresá un correo electrónico válido.";
    }

    if (!formData.password) {
      errs.password = "La contraseña es obligatoria.";
    } else if (
      !passwordCriteria.hasMinLength ||
      !passwordCriteria.hasLetter ||
      !passwordCriteria.hasNumber
    ) {
      errs.password = "La contraseña debe tener al menos 8 caracteres, una letra y un número.";
    }

    return errs;
  }, [formData, passwordCriteria]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (firebaseError) setFirebaseError(null);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setHasSubmitted(true);
    setFirebaseError(null);

    if (Object.keys(errors).length > 0) return;

    setIsLoading(true);
    try {
      const fullName = `${formData.name.trim()} ${formData.lastName.trim()}`;
      await signup(formData.email.trim(), formData.password, fullName);
      navigate("/", { replace: true });
    } catch (err: unknown) {
      setFirebaseError(getAuthErrorMessage(err));
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogle = async () => {
    setFirebaseError(null);
    setIsLoading(true);
    try {
      const profile = await signinWithGoogle();
      navigate(profile.role === "admin" ? "/admin" : "/", { replace: true });
    } catch (err: any) {
      if (err?.code !== "auth/popup-closed-by-user") {
        setFirebaseError(getAuthErrorMessage(err));
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="mx-auto flex min-h-[calc(100vh-80px)] max-w-md items-center justify-center px-4 py-10">
      <section className="w-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-md sm:p-8">
        <div className="mb-6 text-center">
          <img src={logoImg} alt="Supermercado Pague Menos" className="mx-auto mb-3 h-14 w-auto object-contain" />
          <h1 className="text-2xl font-extrabold text-[var(--text)]">Crear una cuenta</h1>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Registrate como cliente para comprar en la tienda
          </p>
        </div>

        {firebaseError && (
          <div
            role="alert"
            className="mb-4 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm font-medium text-red-700"
          >
            {firebaseError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-bold text-[var(--text)]">Nombre *</label>
              <input
                name="name"
                type="text"
                placeholder="Ej. Juan"
                value={formData.name}
                onChange={handleChange}
                className={`w-full rounded-xl border bg-[var(--surface-alt)] px-3.5 py-2.5 text-sm text-[var(--text)] outline-none focus:border-[#0066cc] ${
                  hasSubmitted && errors.name ? "border-red-500" : "border-[var(--border)]"
                }`}
              />
              {hasSubmitted && errors.name && (
                <p className="mt-1 text-xs font-medium text-red-500">{errors.name}</p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-sm font-bold text-[var(--text)]">Apellido *</label>
              <input
                name="lastName"
                type="text"
                placeholder="Ej. Pérez"
                value={formData.lastName}
                onChange={handleChange}
                className={`w-full rounded-xl border bg-[var(--surface-alt)] px-3.5 py-2.5 text-sm text-[var(--text)] outline-none focus:border-[#0066cc] ${
                  hasSubmitted && errors.lastName ? "border-red-500" : "border-[var(--border)]"
                }`}
              />
              {hasSubmitted && errors.lastName && (
                <p className="mt-1 text-xs font-medium text-red-500">{errors.lastName}</p>
              )}
            </div>
          </div>

          <div>
            <label className="mb-1 block text-sm font-bold text-[var(--text)]">
              Correo electrónico *
            </label>
            <input
              name="email"
              type="email"
              autoComplete="email"
              placeholder="nombre@correo.com"
              value={formData.email}
              onChange={handleChange}
              className={`w-full rounded-xl border bg-[var(--surface-alt)] px-3.5 py-2.5 text-sm text-[var(--text)] outline-none focus:border-[#0066cc] ${
                hasSubmitted && errors.email ? "border-red-500" : "border-[var(--border)]"
              }`}
            />
            {hasSubmitted && errors.email && (
              <p className="mt-1 text-xs font-medium text-red-500">{errors.email}</p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-sm font-bold text-[var(--text)]">Contraseña *</label>
            <div className="relative flex items-center">
              <input
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="Mínimo 8 caracteres"
                value={formData.password}
                onChange={handleChange}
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

            <div className="mt-2 rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] p-2.5 text-xs">
              <p className="mb-1 font-bold text-[var(--text)]">Requisitos de seguridad:</p>
              <ul className="space-y-0.5">
                <li className={passwordCriteria.hasMinLength ? "text-emerald-600 font-semibold" : "text-[var(--text-muted)]"}>
                  {passwordCriteria.hasMinLength ? "✓" : "○"} Mínimo 8 caracteres
                </li>
                <li className={passwordCriteria.hasLetter ? "text-emerald-600 font-semibold" : "text-[var(--text-muted)]"}>
                  {passwordCriteria.hasLetter ? "✓" : "○"} Al menos una letra
                </li>
                <li className={passwordCriteria.hasNumber ? "text-emerald-600 font-semibold" : "text-[var(--text-muted)]"}>
                  {passwordCriteria.hasNumber ? "✓" : "○"} Al menos un número
                </li>
              </ul>
            </div>

            {hasSubmitted && errors.password && (
              <p className="mt-1 text-xs font-medium text-red-500">{errors.password}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full cursor-pointer rounded-xl bg-[#0066cc] px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#0052a3] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isLoading ? "Creando cuenta..." : "Crear cuenta"}
          </button>

          <div className="relative my-3 flex items-center justify-center">
            <span className="w-full border-t border-[var(--border)]" />
            <span className="bg-[var(--surface)] px-3 text-xs text-[var(--text-muted)]">o</span>
            <span className="w-full border-t border-[var(--border)]" />
          </div>

          <button
            type="button"
            disabled={isLoading}
            onClick={handleGoogle}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-4 py-2.5 text-sm font-bold text-[var(--text)] transition-colors hover:border-[#0066cc] disabled:opacity-50"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18c-.75 1.49-1.18 3.16-1.18 4.94s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05" />
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335" />
            </svg>
            Registrarse con Google
          </button>
        </form>

        <footer className="mt-6 border-t border-[var(--border)] pt-4 text-center text-sm text-[var(--text-muted)]">
          ¿Ya tenés una cuenta?{" "}
          <Link to="/login" className="font-bold text-[#0066cc] hover:underline">
            Iniciá sesión aquí
          </Link>
        </footer>
      </section>
    </main>
  );
}