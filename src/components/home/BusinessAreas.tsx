import { TransitionLink } from '../TransitionLink';
import { SplitReveal } from '../SplitReveal';
import { areas } from '@/content/home';

/** Dos áreas de negocio con el mismo peso; debajo, los servicios transversales (Construcción resaltada). */
export function BusinessAreas() {
  const last = areas.transversalItems.length - 1;
  return (
    <section data-header-theme="dark" className="bg-ink text-bone py-[clamp(4.5rem,9vw,8rem)]">
      <div className="shell">
        <p className="label text-bone/70">{areas.label}</p>
        <h2 className="display t-line-long mt-6 font-extrabold">
          <SplitReveal as="span" className="block">
            {areas.title}
          </SplitReveal>
        </h2>
        <div className="mt-12 grid gap-6 sm:mt-16 md:grid-cols-2 md:gap-8">
          {areas.items.map((a, i) => (
            <article key={a.title} className="border-bone/25 border-t pt-6">
              <p className="display text-brand-bright text-[clamp(1.5rem,1.2rem+1vw,2.25rem)] font-extrabold tracking-tight">
                {String(i + 1).padStart(2, '0')}
              </p>
              <h3 className="display mt-4 text-[clamp(1.625rem,1.15rem+1.5vw,2.5rem)] font-extrabold">
                {a.title}
              </h3>
              <p className="text-bone/85 mt-4 max-w-[40ch] leading-relaxed">{a.text}</p>
              <p className="label text-bone/70 mt-6">{a.scope}</p>
              <TransitionLink
                href={a.href}
                data-cursor="link"
                className="label link-draw mt-6 inline-block pb-1 font-semibold"
              >
                {a.projectsLabel} ↗
              </TransitionLink>
            </article>
          ))}
        </div>
        <p className="display mt-14 text-[clamp(1.5rem,1.1rem+1.5vw,2.5rem)] font-extrabold">
          {areas.closing}
        </p>
        <div className="border-bone/25 mt-8 flex flex-wrap items-center justify-between gap-6 border-t pt-8">
          <p className="label flex flex-wrap items-center gap-x-3 gap-y-2">
            {areas.transversalItems.map((t, i) => (
              <span key={t} className="inline-flex items-center gap-x-3">
                {i === last ? (
                  <span className="border-brand-bright text-bone border-b-2 pb-1 font-extrabold">
                    {t}
                  </span>
                ) : (
                  <span className="text-bone/70">{t}</span>
                )}
                {i < last && (
                  <span aria-hidden="true" className="text-bone/40">
                    ·
                  </span>
                )}
              </span>
            ))}
          </p>
          <TransitionLink
            href="/servicios"
            data-cursor="link"
            className="label bg-bone text-ink hover:bg-bone-2 inline-flex items-center rounded-full px-7 py-4 transition-colors duration-500"
          >
            Ver todos los servicios
          </TransitionLink>
        </div>
      </div>
    </section>
  );
}
