// src/components/NuestrosProductosBanner.tsx
import type { JSX } from "react";

interface NuestrosProductosBannerProps {
  imageUrl?: string;
}

export function NuestrosProductosBanner({
  imageUrl = "URL_DE_TU_IMAGEN_3_AQUI.jpg",
}: NuestrosProductosBannerProps): JSX.Element {
  return (
    <section
      style={{ backgroundImage: `url(${imageUrl})` }}
      className="relative mb-6 flex h-40 w-full items-center justify-center overflow-hidden rounded-3xl bg-cover bg-center bg-no-repeat text-center shadow-md sm:h-48 lg:h-56"
    >
      {/* Capa de contraste */}
      <div className="absolute inset-0 bg-[#001d3d]/60" />

      {/* Texto superpuesto */}
      <div className="relative z-10 mx-auto max-w-3xl px-5 py-4 text-white">
        <h2 className="text-2xl font-extrabold tracking-tight drop-shadow-md sm:text-4xl lg:text-[2.75rem]">
          Nuestros Productos
        </h2>

        <p className="mt-1.5 text-xs font-medium text-white/95 drop-shadow sm:text-base lg:text-lg">
          Precios bajos todos los días en Supermercado Pague Menos
        </p>
      </div>
    </section>
  );
}