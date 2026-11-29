import { TransitionLink } from '../TransitionLink';
import { PhotoFrame } from '../PhotoFrame';
import { Rule } from '../Rule';
import { SplitReveal } from '../SplitReveal';
import { featured } from '@/content/home';

export type FeaturedItem = {
  slug: string;
  title: string;
  meta: string;
  src: string;
  blur: string;
  alt: string;
};

/** Ocho proyectos destacados en cuatro columnas (izquierda comercial/corporativo, derecha inmobiliario). */
export function FeaturedGrid({ items }: { items: FeaturedItem[] }) {
  return (
    <section className="bg-bone py-[clamp(4.5rem,9vw,8rem)]">
      <div className="shell">
        <Rule />
        <div className="grid-12 mt-10 gap-y-6 sm:mt-14">
          <p className="label text-stone col-span-12">{featured.label}</p>
          <p className="display text-brand-bright col-span-12 text-[clamp(1.125rem,1rem+0.6vw,1.5rem)] font-extrabold">
            {featured.lead}
          </p>
          <h2 className="display t-line col-span-12 font-extrabold">
            <SplitReveal as="span" className="block">
              {featured.title}
            </SplitReveal>
          </h2>
        </div>
        <div className="mt-8 grid gap-6 md:grid-cols-2 md:gap-12">
          {featured.paragraphs.map((p) => (
            <p
              key={p.slice(0, 24)}
              className="text-ink/85 text-[clamp(1.0625rem,0.98rem+0.4vw,1.25rem)] leading-relaxed"
            >
              {p}
            </p>
          ))}
        </div>
        <p className="display mt-8 text-[clamp(1.25rem,1rem+1vw,1.875rem)] font-extrabold">
          {featured.tagline}
        </p>
        <ul className="mt-14 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((p) => (
            <li key={p.slug}>
              <TransitionLink
                href={`/proyectos/${p.slug}`}
                data-cursor="ver"
                className="group block"
              >
                <div className="bg-bone-2 relative aspect-[4/3] overflow-hidden">
                  <PhotoFrame
                    src={p.src}
                    blur={p.blur}
                    alt={p.alt}
                    sizes="(min-width: 1024px) 22vw, (min-width: 640px) 46vw, 92vw"
                    imgClassName="transition-transform duration-[1400ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
                  />
                </div>
                <p className="label text-stone mt-4">{p.meta}</p>
                <h3 className="display mt-2 text-[clamp(1.125rem,1rem+0.5vw,1.375rem)] leading-tight font-extrabold">
                  {p.title}
                </h3>
              </TransitionLink>
            </li>
          ))}
        </ul>
        <TransitionLink
          href="/proyectos"
          data-cursor="link"
          className="label bg-ink text-bone hover:bg-graphite mt-14 inline-flex items-center rounded-full px-8 py-5 transition-colors duration-500"
        >
          {featured.cta} ↗
        </TransitionLink>
      </div>
    </section>
  );
}
