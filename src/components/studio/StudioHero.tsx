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
 * Hero de /nosotros: dos fotos contiguas (una por trayectoria), completas y sin texto encima, y debajo
 * el titular en dos líneas. Así ninguna foto se corta ni se tapa con letras.
 */
export function StudioHero({ photos }: { photos: [StudioHeroPhoto, StudioHeroPhoto] }) {
  return (
    <section data-header-theme="dark" className="bg-ink text-bone pt-[var(--header-h)]">
      <div className="grid gap-px md:grid-cols-2">
        {photos.map((p, i) => (
          <figure key={p.src} className="m-0">
            <div className="relative h-[44svh] overflow-hidden md:h-[54svh]">
              <PhotoFrame
                src={p.src}
                blur={p.blur}
                alt={p.alt}
                sizes="(min-width: 768px) 50vw, 100vw"
                priority={i === 0}
                quality={82}
              />
            </div>
            <figcaption className="label text-bone/80 px-[var(--gutter)] pt-4">
              <span className="text-brand-bright mr-3">{i === 0 ? 'I' : 'II'}</span>
              {p.area}
              <span className="text-bone/55 ml-2 hidden lg:inline">· {p.project}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="shell pt-[clamp(2.5rem,5vw,4.5rem)] pb-[clamp(3.5rem,7vw,6rem)]">
        <p className="label text-bone/85 mb-6">
          <span className="text-brand-bright">{studioHero.label.slice(0, 2)}</span>
          {studioHero.label.slice(2).toUpperCase()}
        </p>
        <h1 className="display max-w-[26ch] text-[clamp(1.9rem,0.8rem+3vw,3.75rem)] leading-[1.12] font-extrabold">
          <WordReveal as="span" delay={0.15} stagger={0.05} className="block">
            {studioHero.lines.join(' ')}
          </WordReveal>
        </h1>
        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3">
          <p className="label text-bone">{studioHero.tagline}</p>
          <p className="label text-bone/70 tracking-[0.5em]">{studioHero.signature}</p>
        </div>
      </div>
    </section>
  );
}
