import type { Metadata } from 'next';
import dynamic from 'next/dynamic';
import { PhotoFrame } from '@/components/PhotoFrame';
import Image from 'next/image';
import { Rule } from '@/components/Rule';
import { WordReveal } from '@/components/WordReveal';
import { clientsPage } from '@/content/home';
import { heroPhoto, photo } from '@/content/images';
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
  // Mosaico con las fotos más grandes y vistosas (alta resolución, completas, sin recorte):
  // una grande de retail y dos de desarrolladores e instituciones.
  const mosaic = [
    {
      ...heroPhoto('indian-chic-real-plaza-puruchuco')!,
      alt: alt('indian-chic-real-plaza-puruchuco'),
    },
    { ...photo('cibertec-san-juan-de-lurigancho')!, alt: alt('cibertec-san-juan-de-lurigancho') },
    { ...photo('residencial-los-ciruelos')!, alt: alt('residencial-los-ciruelos') },
  ];

  return (
    <>
      <section className="bg-bone">
        <div className="shell grid items-end gap-x-12 gap-y-12 pt-[calc(var(--header-h)+clamp(3rem,7vw,6rem))] pb-[clamp(3rem,6vw,5rem)] lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="label text-stone mb-8">04 / Clientes</p>
            <h1 className="display max-w-[24ch] text-[clamp(1.9rem,0.9rem+2.7vw,3.5rem)] leading-[1.1] font-extrabold">
              <WordReveal as="span" className="block">
                {clientsPage.title}
              </WordReveal>
            </h1>
            <p className="text-graphite mt-8 max-w-[52ch] text-[clamp(1.0625rem,0.98rem+0.4vw,1.25rem)] leading-relaxed">
              {clientsPage.text}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:col-span-5">
            {mosaic.map((m, i) => (
              <div
                key={m.src}
                className={`bg-bone-2 relative overflow-hidden ${
                  i === 0 ? 'col-span-2 aspect-[16/10]' : 'aspect-[4/3]'
                }`}
              >
                <PhotoFrame
                  src={m.src}
                  blur={m.blur}
                  alt={m.alt}
                  sizes="(min-width: 1024px) 40vw, 92vw"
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
              <h2 className="label text-stone mt-8 mb-8 sm:mt-10">
                <span className="text-brand-bright">{String(i + 1).padStart(2, '0')}</span> /{' '}
                {g.title}
              </h2>
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5 xl:grid-cols-6">
                {g.clients.map((c) => (
                  <li
                    key={c.name}
                    className="border-ink/10 hover:border-ink/40 relative flex h-24 items-center justify-center rounded-sm border bg-white px-4 transition-colors duration-500 sm:h-28"
                  >
                    {c.logo ? (
                      <span className="relative block h-12 w-full max-w-[8rem] sm:h-14">
                        <Image
                          src={c.logo}
                          alt={c.name}
                          fill
                          sizes="(min-width: 1280px) 8rem, 40vw"
                          className="object-contain"
                        />
                      </span>
                    ) : (
                      <span className="display text-ink/80 text-center text-[0.95rem] leading-tight font-bold sm:text-[1.05rem]">
                        {c.name}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <Closing />
    </>
  );
}
