// src/components/NuestrosProductosBanner.tsx
import type { JSX } from "react";
import carritoImg from "../assets/carrito.png";
import cestoImg from "../assets/cesto.png";

export function NuestrosProductosBanner(): JSX.Element {
  return (
    <div className="mb-6 w-full">
      <section
        className="
          relative flex min-h-32 w-full
          items-center justify-between
          overflow-hidden rounded-2xl
          bg-gradient-to-r from-[#005CE6] via-[#0C7BFF] to-[#0055E0]
          px-6 py-5 text-white shadow-lg
          dark:from-[#020E24] dark:via-[#061F47] dark:to-[#020B1C]
          sm:min-h-36 sm:px-10 lg:min-h-40 lg:px-14
        "
      >
        {/* Destello celeste en modo claro / azul marino luminoso en modo dark */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute -left-8 top-1/2
            h-48 w-72 -translate-y-1/2 rounded-full
            bg-[#38B6FF]/55
            dark:bg-[#0D3B7A]/55
            sm:left-4 sm:h-56 sm:w-88
          "
        />

        {/* Onda curva blanca bajada para no tapar el carrito */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute -bottom-28 -left-20
            h-36 w-72 rotate-[-10deg] rounded-[100%]
            bg-white
            dark:bg-[#0B2954]/85
          "
        />

        {/* Destello en esquina superior derecha */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute -right-12 -top-20
            h-44 w-72 rotate-[18deg] rounded-[100%]
            bg-[#29A8FF]/55
            dark:bg-[#0A3570]/50
          "
        />

        {/* Curva amarilla en el borde inferior derecho */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute -bottom-24 -right-10
            h-44 w-80 rotate-[-24deg]
            rounded-[100%] border-[10px] border-[#FFD000]
            dark:border-[#FFCC00]/90
            sm:-bottom-20 sm:-right-6 sm:h-48 sm:w-96
          "
        />

        {/* Ícono izquierdo: carrito.png */}
        <div className="relative z-10 flex shrink-0 items-center justify-center sm:pl-4">
          <img
            src={carritoImg}
            alt=""
            className="
              h-12 w-12 object-contain
              brightness-0 invert drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]
              sm:h-16 sm:w-16 lg:h-20 lg:w-20
            "
          />
        </div>

        {/* Contenido central: Título + Subtítulo + Curva amarilla sutil */}
        <div className="relative z-10 mx-auto max-w-2xl px-2 text-center">
          <h2
            className="
              text-2xl font-extrabold tracking-tight
              text-white drop-shadow-sm
              sm:text-3xl lg:text-[2.5rem]
            "
          >
            Nuestros Productos
          </h2>

          <p
            className="
              mt-1 text-xs font-semibold
              text-white drop-shadow-xs
              sm:text-sm lg:text-base
            "
          >
            Precios bajos todos los días en Supermercado Pague Menos
          </p>

          <div
            aria-hidden="true"
            className="
              mx-auto mt-1.5 h-2 w-44
              rounded-t-full border-t-[3px] border-[#FFD000]
            "
          />
        </div>

        {/* Ícono derecho: cesto.png */}
        <div className="relative z-10 flex shrink-0 items-center justify-center sm:pr-4">
          <img
            src={cestoImg}
            alt=""
            className="
              h-12 w-12 object-contain
              opacity-35 brightness-0 invert
              dark:opacity-25
              sm:h-16 sm:w-16 lg:h-20 lg:w-20
            "
          />
        </div>
      </section>
    </div>
  );
}