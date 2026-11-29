import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import { PhotoFrame } from '@/components/PhotoFrame';
import { TransitionLink } from '@/components/TransitionLink';
import { ServicesHero, type ServicesSlide } from '@/components/studio/ServicesHero';
import { photo } from '@/content/images';
import { projectBySlug } from '@/content/projects';
import { serviceCatalog, servicesHero } from '@/content/services';
import { pageMeta } from '@/lib/seo';

const Closing = dynamic(() => import('@/components/home/Closing').then((m) => m.Closing));

export const metadata: Metadata = pageMeta({
  title: 'Servicios de arquitectura, gerencia y construcción',
  path: '/servicios',
  description:
    'Arquitectura comercial y retail, desarrollo inmobiliario y urbanismo, corporativa, residencial, gastronómica, educativa e institucional, consultoría, gerencia de proyectos y construcción como contratista principal.',
});

export default function ServiciosPage() {
  const slides: ServicesSlide[] = servicesHero.slides.flatMap((s) => {
    const ph = photo(s.key, s.index);
    if (!ph) return [];
    return [{ src: ph.src, blur: ph.blur, alt: s.alt, label: s.label, project: s.project }];
  });

  return (
    <>
      <ServicesHero
        label={servicesHero.label}
        lines={servicesHero.lines}
        lead={servicesHero.lead}
        tagline={servicesHero.tagline}
        slides={slides}
      />

      <section className="bg-bone py-[clamp(4.5rem,9vw,8rem)]">
        <div className="shell">
          <ol className="grid gap-x-10 gap-y-16 md:grid-cols-2 lg:gap-x-14">
            {serviceCatalog.map((s, i) => {
              const ph = photo(s.photo.key, s.photo.index);
              const proj = projectBySlug(s.photo.key);
              const verProyectos = s.category ? `/proyectos?categoria=${s.category}` : '/proyectos';
              return (
                <li key={s.id} id={s.id} className="scroll-mt-28">
                  {ph && (
                    <div className="bg-bone-2 relative aspect-[16/9] w-full overflow-hidden">
                      <PhotoFrame
                        src={ph.src}
                        blur={ph.blur}
                        alt={`${s.photo.project}, proyecto de MD&C Arquitectos${proj?.location ? ` en ${proj.location}` : ''}`}
                        sizes="(min-width: 768px) 46vw, 92vw"
                      />
                    </div>
                  )}
                  <p className="label text-stone mt-3">{s.photo.project}</p>
                  <div className="border-ink mt-6 border-t-2 pt-6">
                    <p className="display text-brand-bright text-[clamp(1.75rem,1.3rem+1.3vw,2.75rem)] leading-none font-extrabold">
                      {String(i + 1).padStart(2, '0')}
                    </p>
                    <h2 className="display mt-4 text-[clamp(1.625rem,1.15rem+1.5vw,2.5rem)] leading-[1.05] font-extrabold">
                      {s.title}
                    </h2>
                    <div className="text-ink/90 mt-5 max-w-[56ch] space-y-3 leading-relaxed">
                      {s.paragraphs.map((p) => (
                        <p key={p.slice(0, 24)}>{p}</p>
                      ))}
                    </div>
                    <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
                      <TransitionLink
                        href={verProyectos}
                        data-cursor="link"
                        className="label link-draw pb-1 font-bold"
                      >
                        Ver proyectos
                      </TransitionLink>
                      {s.detail && (
                        <TransitionLink
                          href={`/servicios/${s.detail}`}
                          data-cursor="link"
                          className="label link-draw pb-1 font-bold"
                        >
                          Conocer el servicio
                        </TransitionLink>
                      )}
                      <TransitionLink
                        href={`/contacto?tipo=${encodeURIComponent(s.tipo)}`}
                        data-cursor="link"
                        className="label bg-ink text-bone hover:bg-graphite inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-bold transition-colors duration-500"
                      >
                        Solicitar una propuesta <span aria-hidden="true">↗</span>
                      </TransitionLink>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <Closing />
    </>
  );
}
