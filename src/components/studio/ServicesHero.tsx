'use client';

import { useCallback, useEffect, useState } from 'react';
import { PhotoFrame } from '../PhotoFrame';
import { WordReveal } from '../WordReveal';

export type ServicesSlide = {
  src: string;
  blur: string;
  alt: string;
  /** Línea de servicio que ilustra la foto. */
  label: string;
  /** Proyecto fotografiado. */
  project: string;
};

const INTERVAL = 6500;

/**
 * Hero de /servicios: secuencia de fotos panorámicas (completas, sin recorte) que recorre las líneas de
 * servicio, de la arquitectura comercial a los procesos constructivos. El oscurecimiento es leve para
 * que se aprecie la calidad arquitectónica.
 */
export function ServicesHero({
  label,
  lines,
  lead,
  tagline,
  slides,
}: {
  label: string;
  lines: readonly string[];
  lead: string;
  tagline: string;
  slides: ServicesSlide[];
}) {
  const [i, setI] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const go = useCallback(
    (n: number) => {
      setPrev(i);
      setI(n);
    },
    [i],
  );
  const next = (i + 1) % slides.length;

  useEffect(() => {
    if (paused || slides.length < 2) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = window.setTimeout(() => go(next), INTERVAL);
    return () => window.clearTimeout(t);
  }, [paused, slides.length, go, next]);

  return (
    <section
      data-header-theme="dark"
      className="bg-ink text-bone relative isolate min-h-[100svh] overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {slides.map((s, n) =>
        n !== i && n !== prev && n !== next ? null : (
          <div
            key={s.src}
            aria-hidden={n !== i}
            className={`absolute inset-0 transition-opacity duration-[1400ms] ease-in-out ${
              n === i ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <PhotoFrame
              src={s.src}
              blur={s.blur}
              alt={s.alt}
              sizes="100vw"
              priority={n === 0}
              quality={80}
            />
          </div>
        ),
      )}
      {/* Oscurecimiento leve: firme solo donde va el texto */}
      <div className="from-ink/85 via-ink/10 to-ink/30 pointer-events-none absolute inset-0 bg-gradient-to-t" />

      <div className="shell relative z-10 flex min-h-[100svh] flex-col justify-end pt-[calc(var(--header-h)+4rem)] pb-[clamp(4rem,8vw,6.5rem)]">
        <p className="label text-bone/90 mb-6 [text-shadow:0_1px_12px_rgba(0,0,0,0.5)]">
          <span className="text-brand-bright">{label.slice(0, 2)}</span>
          {label.slice(2)}
        </p>
        <h1 className="display text-[clamp(2.25rem,1rem+4.4vw,5.5rem)] leading-[1] font-extrabold [text-shadow:0_2px_24px_rgba(0,0,0,0.35)]">
          {lines.map((l, n) => (
            <WordReveal key={l} as="span" delay={0.15 + n * 0.25} className="block">
              {l}
            </WordReveal>
          ))}
        </h1>
        <p className="text-bone/95 mt-8 max-w-[52ch] text-[clamp(1.0625rem,0.95rem+0.55vw,1.3125rem)] leading-relaxed [text-shadow:0_1px_14px_rgba(0,0,0,0.5)]">
          {lead}
        </p>
        <div className="mt-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <p className="label text-bone [text-shadow:0_1px_12px_rgba(0,0,0,0.5)]">{tagline}</p>
          <div className="flex flex-col gap-3 sm:items-end">
            <p
              className="label text-bone/90 [text-shadow:0_1px_12px_rgba(0,0,0,0.5)]"
              aria-live="polite"
            >
              <span className="text-brand-bright mr-3">{String(i + 1).padStart(2, '0')}</span>
              {slides[i].label}
              <span className="text-bone/65 ml-2 hidden md:inline">· {slides[i].project}</span>
            </p>
            <div className="flex gap-2" role="tablist" aria-label="Fotos de servicios">
              {slides.map((s, n) => (
                <button
                  key={s.src}
                  type="button"
                  role="tab"
                  aria-selected={n === i}
                  aria-label={`Ver foto ${n + 1}: ${s.label}`}
                  onClick={() => go(n)}
                  data-cursor="link"
                  className="group py-2"
                >
                  <span
                    className={`block h-0.5 w-8 transition-colors duration-500 sm:w-10 ${
                      n === i ? 'bg-brand-bright' : 'bg-bone/40 group-hover:bg-bone'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
