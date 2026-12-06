// src/components/InicioCarrusel.tsx
import { useEffect, useState, type JSX } from "react";
import { Link } from "react-router-dom";
import banerImg from "../assets/baner_inicio.jpg";
import banerNavidad from "../assets/baner_navidad.jpg";

export interface SlideItem {
  id: number;
  title: string;
  subtitle: string;
  buttonText: string;
  buttonLink: string;
  backgroundImage: string;
}

interface InicioCarruselProps {
  slides?: SlideItem[];
}

const DEFAULT_SLIDES: SlideItem[] = [
  {
    id: 1,
    title: "Bienvenido a Supermercado Pague Menos",
    subtitle:
      "Encontrá los productos que estás buscando al mejor precio todos los días.",
    buttonText: "Ver productos",
    buttonLink: "/products",
    backgroundImage: banerImg,
  },
  {
    id: 2,
    title: "¡Promociones Navideñas!",
    subtitle: "Disfrutá de nuestras ofertas especiales para estas fiestas.",
    buttonText: "Ver ofertas",
    buttonLink: "/products?category=golosinas",
    backgroundImage: banerNavidad,
  },
];

export function InicioCarrusel({
  slides = DEFAULT_SLIDES,
}: InicioCarruselProps): JSX.Element {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);

    return () => clearInterval(timer);
  }, [slides.length]);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      aria-label="Promociones destacadas"
      className="relative mb-8 h-64 w-full overflow-hidden rounded-3xl shadow-md sm:h-80 lg:h-[420px]"
    >
      {slides.map((slide, index) => {
        const isActive = index === currentSlide;

        return (
          <div
            key={slide.id}
            style={{ backgroundImage: `url(${slide.backgroundImage})` }}
            className={`absolute inset-0 flex items-center justify-center bg-cover bg-center bg-no-repeat text-center transition-opacity duration-700 ease-in-out ${
              isActive
                ? "z-10 opacity-100"
                : "pointer-events-none z-0 opacity-0"
            }`}
          >
            {/* Capa oscura para garantizar contraste y legibilidad */}
            <div className="absolute inset-0 bg-[#001d3d]/60" />

            {/* Contenido superpuesto */}
            <div className="relative z-20 mx-auto max-w-3xl px-6 py-4 text-white">
              <h2 className="text-2xl font-extrabold tracking-tight drop-shadow-md sm:text-4xl lg:text-5xl">
                {slide.title}
              </h2>

              <p className="mx-auto mt-3 max-w-2xl text-sm font-medium text-white/95 drop-shadow sm:text-lg lg:text-xl">
                {slide.subtitle}
              </p>

              <Link
                to={slide.buttonLink}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#facc15] px-6 py-2.5 text-sm font-extrabold text-slate-950 shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#eab308] sm:text-base"
              >
                <span>{slide.buttonText}</span>
                <span aria-hidden="true">›</span>
              </Link>
            </div>
          </div>
        );
      })}

      {/* Flechas laterales */}
      <button
        type="button"
        onClick={prevSlide}
        aria-label="Banner anterior"
        className="absolute top-1/2 left-3 z-30 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/40 text-lg font-bold text-white backdrop-blur-xs transition hover:bg-black/65 sm:left-4 sm:h-10 sm:w-10"
      >
        ‹
      </button>

      <button
        type="button"
        onClick={nextSlide}
        aria-label="Siguiente banner"
        className="absolute top-1/2 right-3 z-30 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/40 text-lg font-bold text-white backdrop-blur-xs transition hover:bg-black/65 sm:right-4 sm:h-10 sm:w-10"
      >
        ›
      </button>

      {/* Indicadores inferiores */}
      <div className="absolute bottom-3.5 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2.5">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => setCurrentSlide(index)}
            aria-label={`Ir al banner ${index + 1}`}
            className={`h-3 cursor-pointer rounded-full transition-all ${
              index === currentSlide
                ? "w-7 bg-[#facc15]"
                : "w-3 bg-white/60 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </section>
  );
}