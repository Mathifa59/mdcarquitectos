import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import { PhotoFrame } from '@/components/PhotoFrame';
import { Rule } from '@/components/Rule';
import { WordReveal } from '@/components/WordReveal';
import { clientsPage } from '@/content/home';
import { photo, photos } from '@/content/images';
import { projectBySlug } from '@/content/projects';
import { pageMeta } from '@/lib/seo';

const Closing = dynamic(() => import('@/components/home/Closing').then((m) => m.Closing));

export const metadata: Metadata = pageMeta({
  title: 'Clientes',
  path: '/clientes',
  description:
    'Empresas, marcas, desarrolladores e instituciones con las que hemos colaborado en arquitectura comercial y desarrollo inmobiliario.',
});

const alt = (slug: string) => {
  const p = projectBySlug(slug)!;
  return `${p.title}, proyecto de MD&C Arquitectos${p.location ? ` en ${p.location}` : ''}`;
};

export default function ClientesPage() {
  // Mosaico: una vertical (Topitop) y dos horizontales, fotos completas sin recorte.
  const tall = photos('topitop-mega-plaza').find((p) => p.src.endsWith('04.webp'))!;
  const mosaic = [
    { ...tall, alt: alt('topitop-mega-plaza') },
    { ...photo('starbucks-cayma')!, alt: alt('starbucks-cayma') },
    { ...photo('marathon-mega-plaza')!, alt: alt('marathon-mega-plaza') },
  ];

  return (
    <>
      <section className="bg-bone">
        <div className="shell grid items-end gap-x-12 gap-y-12 pt-[calc(var(--header-h)+clamp(3rem,7vw,6rem))] pb-[clamp(3rem,6vw,5rem)] lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="label text-stone mb-8">04 / Clientes</p>
            <h1 className="display t-h1 max-w-[16ch]">
              <WordReveal as="span" className="block">
                {clientsPage.title}
              </WordReveal>
            </h1>
            <p className="text-graphite mt-8 max-w-[52ch] text-[clamp(1.0625rem,0.98rem+0.4vw,1.25rem)] leading-relaxed">
              {clientsPage.text}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:col-span-6">
            {mosaic.map((m, i) => (
              <div
                key={m.src}
                className={`bg-bone-2 relative overflow-hidden ${
                  i === 0 ? 'row-span-2 aspect-[3/4]' : 'aspect-[4/3]'
                }`}
              >
                <PhotoFrame
                  src={m.src}
                  blur={m.blur}
                  alt={m.alt}
                  sizes="(min-width: 1024px) 28vw, 46vw"
                  priority={i === 0}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-bone py-[clamp(4.5rem,9vw,8rem)]">
        <div className="shell space-y-16 sm:space-y-20">
          {clientsPage.groups.map((g, i) => (
            <div key={g.title}>
              <Rule />
              <div className="grid-12 mt-8 gap-y-8 sm:mt-10">
                <h2 className="label text-stone col-span-12 lg:col-span-3">
                  {String(i + 1).padStart(2, '0')} / {g.title}
                </h2>
                <ul className="col-span-12 grid gap-x-8 sm:grid-cols-2 lg:col-span-9 lg:grid-cols-3">
                  {g.names.map((n) => (
                    <li
                      key={n}
                      className="border-ink/15 display border-t py-5 text-[clamp(1.125rem,1rem+0.6vw,1.5rem)]"
                    >
                      {n}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Closing />
    </>
  );
}
