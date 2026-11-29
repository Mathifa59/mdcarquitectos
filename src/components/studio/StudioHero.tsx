import { PhotoFrame } from '../PhotoFrame';
import { WordReveal } from '../WordReveal';
import { studioHero } from '@/content/studio';

export type StudioHeroPhoto = {
  src: string;
  blur: string;
  alt: string;
  area: string;
  project: string;
};

/**
 * Hero de /estudio: dos fotos panorámicas contiguas (una por trayectoria), completas y sin recortar,
 * con un oscurecimiento leve para que el texto en blanco se lea sin tapar el detalle arquitectónico.
 */
export function StudioHero({ photos }: { photos: [StudioHeroPhoto, StudioHeroPhoto] }) {
  return (
    <section
      data-header-theme="dark"
      className="bg-ink text-bone relative isolate min-h-[100svh] overflow-hidden"
    >
      <div className="absolute inset-0 grid grid-rows-2 gap-px md:grid-cols-2 md:grid-rows-1">
        {photos.map((p, i) => (
          <div key={p.src} className="relative overflow-hidden">
            <PhotoFrame
              src={p.src}
              blur={p.blur}
              alt={p.alt}
              sizes="(min-width: 768px) 50vw, 100vw"
              priority={i === 0}
              quality={80}
            />
            <p className="label text-bone/85 absolute bottom-6 left-[var(--gutter)] z-10 hidden max-w-[80%] [text-shadow:0_1px_12px_rgba(0,0,0,0.5)] md:block">
              <span className="text-brand-bright mr-3">{i === 0 ? 'I' : 'II'}</span>
              {p.area}
              <span className="text-bone/60 ml-2 hidden lg:inline">· {p.project}</span>
            </p>
          </div>
        ))}
      </div>
      {/* Oscurecimiento leve, más suave arriba y más firme donde va el texto */}
      <div className="from-ink/80 via-ink/20 to-ink/30 pointer-events-none absolute inset-0 bg-gradient-to-t" />

      <div className="shell relative z-10 flex min-h-[100svh] flex-col justify-end pt-[calc(var(--header-h)+4rem)] pb-[clamp(4.5rem,9vw,7rem)]">
        <p className="label text-bone/90 mb-6 [text-shadow:0_1px_12px_rgba(0,0,0,0.5)]">
          <span className="text-brand-bright">{studioHero.label.slice(0, 2)}</span>
          {studioHero.label.slice(2).toUpperCase()}
        </p>
        <h1 className="display text-[clamp(2.25rem,1rem+4.6vw,5.75rem)] leading-[1] font-extrabold [text-shadow:0_2px_24px_rgba(0,0,0,0.35)]">
          {studioHero.lines.map((l, i) => (
            <WordReveal key={l} as="span" delay={0.15 + i * 0.25} className="block">
              {l}
            </WordReveal>
          ))}
        </h1>
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
          <p className="label text-bone [text-shadow:0_1px_12px_rgba(0,0,0,0.5)]">
            {studioHero.tagline}
          </p>
          <p className="label text-bone/70 tracking-[0.5em] [text-shadow:0_1px_12px_rgba(0,0,0,0.5)]">
            {studioHero.signature}
          </p>
        </div>
      </div>
    </section>
  );
}
