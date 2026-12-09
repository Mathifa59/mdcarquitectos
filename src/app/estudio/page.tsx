import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import { PhotoFrame } from '@/components/PhotoFrame';
import { Rule } from '@/components/Rule';
import { SplitReveal } from '@/components/SplitReveal';
import { PartnerCard } from '@/components/studio/PartnerCard';
import { StudioHero } from '@/components/studio/StudioHero';
import { heroPhoto, photo } from '@/content/images';
import { projectBySlug } from '@/content/projects';
import { approach, brandStatement, team as teamText } from '@/content/studio';
import { jose, mariyoli, renato } from '@/content/team';
import { pageMeta } from '@/lib/seo';

const Closing = dynamic(() => import('@/components/home/Closing').then((m) => m.Closing));

export const metadata: Metadata = pageMeta({
  title: 'Nosotros',
  path: '/estudio',
  description:
    'MD&C Arquitectos nace de la unión de MDC Arquitectos y Canales Arquitectos: arquitectura comercial y corporativa, urbanismo y desarrollo inmobiliario. Conozca a Mariyoli Delgado, José Canales y Renato Canales Delgado.',
});

export default function EstudioPage() {
  const ph = (key?: string) => {
    const p = key ? photo(key) : undefined;
    return p ? { src: p.src, blur: p.blur } : undefined;
  };
  const altOf = (slug: string) => {
    const p = projectBySlug(slug)!;
    return `${p.title}, proyecto de MD&C Arquitectos${p.location ? ` en ${p.location}` : ''}`;
  };
  // Hero: una foto por trayectoria, completas (sin recorte).
  const left = photo('new-balance')!; // New Balance · Jockey Plaza (fachada)
  const right = photo('la-perla')!; // Edificio La Perla
  const side = heroPhoto('villa-medica') ?? photo('villa-medica')!;

  return (
    <>
      <StudioHero
        photos={[
          {
            src: left.src,
            blur: left.blur,
            alt: altOf('new-balance'),
            area: 'Arquitectura comercial y corporativa',
            project: 'New Balance · Jockey Plaza',
          },
          {
            src: right.src,
            blur: right.blur,
            alt: altOf('la-perla'),
            area: 'Arquitectura y desarrollo inmobiliario',
            project: 'Edificio La Perla',
          },
        ]}
      />

      {/* Nuestro enfoque */}
      <section className="bg-bone py-[clamp(4.5rem,9vw,8rem)]">
        <div className="shell">
          <div className="mb-[clamp(2.5rem,5vw,4rem)]">
            <p className="label text-stone flex items-center gap-4">
              <span aria-hidden="true" className="bg-brand-bright h-0.5 w-10" />
              {approach.label}
            </p>
            <h2 className="display mt-6 max-w-[30ch] text-[clamp(1.9rem,0.9rem+2.9vw,3.5rem)] leading-[1.1] font-extrabold">
              <SplitReveal as="span" className="block">
                {approach.headline}
              </SplitReveal>
            </h2>
          </div>
          <div className="grid-12 gap-y-12">
            <div className="col-span-12 lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <div className="bg-bone-2 relative aspect-[4/5] w-full overflow-hidden">
                  <PhotoFrame
                    src={side.src}
                    blur={side.blur}
                    alt={altOf('villa-medica')}
                    sizes="(min-width: 1024px) 40vw, 92vw"
                  />
                </div>
                <p className="label text-stone mt-4">Villa Médica · Canales Arquitectos</p>
              </div>
            </div>

            <div className="col-span-12 lg:col-span-7">
              <div className="mt-12 grid gap-x-10 gap-y-9 sm:grid-cols-2">
                {approach.blocks.map((b) => (
                  <div key={b.slice(0, 24)}>
                    <span aria-hidden="true" className="bg-brand-bright mb-4 block h-0.5 w-8" />
                    <p className="text-ink/90 text-[1.0625rem] leading-relaxed">{b}</p>
                  </div>
                ))}
              </div>

              <p className="display mt-14 text-[clamp(1.4rem,1rem+1.4vw,2.25rem)] leading-[1.15] font-extrabold">
                {approach.closing}
              </p>
            </div>
          </div>

          {/* Cuatro pilares */}
          <ol className="border-ink/20 mt-[clamp(3.5rem,7vw,6rem)] grid border-t sm:grid-cols-2 lg:grid-cols-4">
            {approach.pillars.map((p, i) => (
              <li
                key={p.title}
                className="border-ink/15 border-b py-8 sm:px-6 sm:first:pl-0 lg:border-r lg:border-b-0 lg:last:border-r-0 lg:last:pr-0"
              >
                <p className="display text-brand-bright text-[clamp(1.75rem,1.3rem+1.3vw,2.75rem)] leading-none font-extrabold">
                  {String(i + 1).padStart(2, '0')}
                </p>
                <h3 className="display mt-5 text-[clamp(1.25rem,1.05rem+0.7vw,1.75rem)] leading-tight font-extrabold">
                  {p.title}
                </h3>
                <p className="text-ink/80 mt-3 max-w-[30ch] leading-relaxed">{p.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Declaración de marca */}
      <section
        data-header-theme="dark"
        aria-label="Declaración de marca"
        className="bg-ink text-bone py-[clamp(5rem,11vw,10rem)]"
      >
        <div className="shell">
          <p className="label text-bone/70 mb-10 tracking-[0.55em] whitespace-pre-wrap sm:mb-14">
            {brandStatement.wordmark}
          </p>
          <p className="text-[clamp(2.1rem,0.9rem+5.4vw,6.5rem)] leading-[1] font-extrabold tracking-[-0.045em]">
            {brandStatement.lines.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </p>
          <p className="label text-brand-bright mt-12 sm:mt-16">{brandStatement.tagline}</p>
        </div>
      </section>

      {/* Fundadores (mismo tamaño y jerarquía) y equipo */}
      <section className="bg-bone-2 py-[clamp(4.5rem,9vw,8rem)]">
        <div className="shell">
          <Rule />
          <div className="grid-12 mt-10 gap-y-8 sm:mt-14">
            <p className="label text-stone col-span-12">{teamText.label}</p>
            <h2 className="display t-line col-span-12 font-extrabold">
              <SplitReveal as="span" className="block">
                {teamText.title}
              </SplitReveal>
            </h2>
          </div>

          <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2">
            {[mariyoli, jose].map((m, i) => (
              <PartnerCard key={m.slug} member={m} photo={ph(m.photo)} index={i} />
            ))}
          </div>

          <div className="border-ink/15 mt-16 border-t pt-8 sm:mt-20">
            <p className="label text-stone mb-8">Equipo profesional</p>
            <div className="grid gap-x-8 gap-y-10 md:grid-cols-2">
              <PartnerCard member={renato} photo={ph(renato.photo)} index={2} />
            </div>
          </div>
        </div>
      </section>

      <Closing />
    </>
  );
}
