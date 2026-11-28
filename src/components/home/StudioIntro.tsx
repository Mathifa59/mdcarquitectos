import { TransitionLink } from '../TransitionLink';
import { Rule } from '../Rule';
import { SplitReveal } from '../SplitReveal';
import { studioIntro } from '@/content/home';

/** Presentación breve del estudio; la versión extensa vive en /estudio. */
export function StudioIntro() {
  return (
    <section className="bg-bone relative py-[clamp(4.5rem,9vw,8rem)]">
      <div className="shell">
        <Rule />
        <div className="grid-12 mt-10 gap-y-8 sm:mt-14">
          <p className="label text-stone col-span-12">{studioIntro.label}</p>
          <div className="col-span-12">
            <h2 className="display t-line-long font-extrabold">
              <SplitReveal as="span" className="block">
                {studioIntro.title}
              </SplitReveal>
            </h2>
            <div className="text-ink/85 mt-8 max-w-[62ch] space-y-5 text-[clamp(1.0625rem,0.98rem+0.4vw,1.25rem)] leading-relaxed">
              {studioIntro.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
            <p className="display mt-8 text-[clamp(1.375rem,1.05rem+1.1vw,2rem)] font-extrabold">
              {studioIntro.tagline}
            </p>
            <TransitionLink
              href="/estudio"
              data-cursor="link"
              className="label bg-ink text-bone hover:bg-graphite mt-10 inline-flex items-center rounded-full px-8 py-5 transition-colors duration-500"
            >
              {studioIntro.cta} ↗
            </TransitionLink>
          </div>
        </div>
      </div>
    </section>
  );
}
