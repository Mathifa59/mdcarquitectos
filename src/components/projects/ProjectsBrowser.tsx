'use client';

import { useSearchParams } from 'next/navigation';
import { PhotoFrame } from '../PhotoFrame';
import { TransitionLink } from '../TransitionLink';
import type { IndexItem } from '../ProjectIndex';

/**
 * Portafolio en una sola grilla de fotos grandes (tres columnas), sin selectores ni separación por estudio:
 * MDC y Canales son una sola firma. Solo si se llega con un enlace `?categoria=` (por ejemplo desde la ficha
 * de un proyecto) se muestra esa categoría, con un aviso discreto para ver todos.
 */
export function ProjectsBrowser({
  items,
  categories,
}: {
  items: IndexItem[];
  categories: { slug: string; label: string }[];
}) {
  const params = useSearchParams();
  const c = params.get('categoria');
  const active = c ? categories.find((x) => x.slug === c) : undefined;
  const shown = active ? items.filter((i) => i.category === active.slug) : items;

  return (
    <div>
      {active && (
        <p className="label text-stone mb-10 flex flex-wrap items-center gap-x-4 gap-y-2">
          Mostrando: {active.label}
          <TransitionLink href="/proyectos" data-cursor="link" className="link-draw pb-1">
            Ver todos los proyectos
          </TransitionLink>
        </p>
      )}

      <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-16">
        {shown.map((p) => (
          <li key={p.slug}>
            <TransitionLink href={`/proyectos/${p.slug}`} data-cursor="ver" className="group block">
              <div className="bg-bone-2 relative aspect-[4/3] overflow-hidden">
                <PhotoFrame
                  src={p.thumb.src}
                  blur={p.thumb.blur}
                  alt={`${p.title}, proyecto de MD&C Arquitectos`}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 46vw, 92vw"
                  imgClassName="transition-transform duration-[1400ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
                />
              </div>
              <p className="label text-stone mt-5">
                {[p.categoryLabel, p.location, p.year].filter(Boolean).join(' · ')}
              </p>
              <h3 className="display mt-2 text-[clamp(1.25rem,1.05rem+0.6vw,1.625rem)] leading-tight font-extrabold">
                {p.title}
              </h3>
            </TransitionLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
