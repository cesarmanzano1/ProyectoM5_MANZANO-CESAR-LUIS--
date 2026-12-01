// src/ui/FondoOndas.tsx
import { useTheme } from "../contexts/theme/useTheme";

export function FondoOndas() {
  const { isDark } = useTheme();

  return (
    <div
      className={`fixed inset-0 -z-10 overflow-hidden transition-colors duration-300 ${
        isDark
          ? "bg-slate-950"
          : "bg-gradient-to-br from-white via-slate-50 to-blue-50/60"
      }`}
    >
      {/* Onda superior derecha (Azul y Amarillo) */}
      <svg
        className="pointer-events-none absolute top-0 right-0 h-[350px] w-[550px]"
        viewBox="0 0 550 350"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M200 0C250 110 380 140 550 110V0H200Z"
          fill={isDark ? "#1e3a8a" : "#3b82f6"}
          fillOpacity={isDark ? "0.45" : "0.85"}
        />
        <path
          d="M270 0C310 75 430 85 550 65V0H270Z"
          fill={isDark ? "#1d4ed8" : "#0066cc"}
        />
        <path
          d="M390 25C445 25 505 45 550 95V62C505 22 445 12 390 25Z"
          fill={isDark ? "#eab308" : "#facc15"}
          fillOpacity={isDark ? "0.85" : "1"}
        />
      </svg>

      {/* Onda inferior izquierda (Celeste suave) */}
      <svg
        className="pointer-events-none absolute bottom-0 left-0 h-[300px] w-[600px]"
        viewBox="0 0 600 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0 160C110 210 220 140 360 220C440 265 520 290 600 300H0V160Z"
          fill={isDark ? "#1e293b" : "#dbeafe"}
          fillOpacity={isDark ? "0.7" : "0.8"}
        />
        <path
          d="M0 220C130 250 240 210 390 300H0V220Z"
          fill={isDark ? "#0f172a" : "#bfdbfe"}
          fillOpacity={isDark ? "0.8" : "0.6"}
        />
      </svg>

      {/* Onda inferior derecha (Azul y Amarillo) */}
      <svg
        className="pointer-events-none absolute bottom-0 right-0 h-[300px] w-[450px]"
        viewBox="0 0 450 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M150 300C210 240 310 260 370 190C405 150 430 120 450 100V300H150Z"
          fill={isDark ? "#1d4ed8" : "#0066cc"}
        />
        <path
          d="M250 300C310 270 385 245 450 135V105C385 215 305 255 250 300Z"
          fill={isDark ? "#eab308" : "#facc15"}
        />
      </svg>
    </div>
  );
}