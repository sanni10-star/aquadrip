"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { heroSliderSlides } from "@/data/navigation";

export function ImageSlider() {
  const [current, setCurrent] = useState(0);
  const total = heroSliderSlides.length;

  const next = useCallback(() => setCurrent((c) => (c + 1) % total), [total]);
  const prev = useCallback(() => setCurrent((c) => (c - 1 + total) % total), [total]);

  useEffect(() => {
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [next]);

  const slide = heroSliderSlides[current];

  return (
    <div className="relative h-full w-full overflow-hidden rounded-xl shadow-md">
      {heroSliderSlides.map((s, i) => (
        <div
          key={s.title}
          className={`absolute inset-0 transition-opacity duration-700 ${
            i === current ? "z-10 opacity-100" : "z-0 opacity-0"
          }`}
        >
          <Image
            src={s.image}
            alt={s.title}
            fill
            quality={100}
            className="object-cover object-center"
            sizes="(max-width: 1024px) 50vw, 45vw"
            priority={i === 0}
            unoptimized
          />
          {/* Dégradé localisé en bas à gauche — image nette ailleurs */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(105deg, rgba(10,99,153,0.88) 0%, rgba(10,99,153,0.55) 28%, rgba(10,99,153,0.12) 48%, transparent 62%)",
            }}
          />
          <div className="pointer-events-none absolute bottom-0 left-0 h-2/5 w-3/5 bg-gradient-to-t from-black/50 to-transparent" />
        </div>
      ))}

      {/* Texte — panneau solide sans blur (préserve la netteté de l'image) */}
      <div className="absolute bottom-0 left-0 z-20 w-full max-w-[92%] p-5 pb-12 sm:max-w-md lg:p-8 lg:pb-14">
        <div className="rounded-2xl border border-white/20 bg-gradient-to-br from-[var(--primary-dark)]/95 to-[var(--dark)]/92 p-5 shadow-xl">
          <p className="mb-2 inline-block rounded-full bg-[var(--secondary)] px-3 py-0.5 text-xs font-bold uppercase tracking-wide text-white">
            {slide.subtitle}
          </p>
          <h2 className="mb-4 text-xl font-bold leading-tight text-white sm:text-2xl lg:text-3xl xl:text-4xl">
            {slide.title}
          </h2>
          <Link href={slide.href} className="btn-cta">
            {slide.cta}
          </Link>
        </div>
      </div>

      <button
        onClick={prev}
        className="absolute left-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/95 p-2 text-[var(--primary-dark)] shadow-md hover:bg-[var(--secondary)] hover:text-white"
        aria-label="Précédent"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        onClick={next}
        className="absolute right-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/95 p-2 text-[var(--primary-dark)] shadow-md hover:bg-[var(--secondary)] hover:text-white"
        aria-label="Suivant"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 gap-2">
        {heroSliderSlides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-2 rounded-full transition-all ${
              i === current ? "w-7 bg-[var(--secondary)]" : "w-2 bg-white/70"
            }`}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
