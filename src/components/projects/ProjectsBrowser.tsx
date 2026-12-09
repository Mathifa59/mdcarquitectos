'use client';

import { useSearchParams } from 'next/navigation';
import { useMemo, useState } from 'react';
import { FilterBar } from '../FilterBar';
import { PhotoFrame } from '../PhotoFrame';
import { TransitionLink } from '../TransitionLink';
import type { IndexItem } from '../ProjectIndex';

type Item = IndexItem & { studio: string };

/** Los dos grupos del portafolio (texto de la clienta, 2026-12-07). */
const GROUPS = [
  { id: 'mdc', title: 'Proyectos retail', note: 'Arquitectura comercial y corporativa' },
  {
    id: 'canales',
    title: 'Canales Arquitectos',
    note: 'Proyectos inmobiliarios, educativos y otros',
  },
] as const;

/**
 * Portafolio en grilla de cuatro columnas, como los destacados del inicio, en dos grupos
 * (proyectos retail / Canales Arquitectos). Solo se puede filtrar por tipo de proyecto.
 */
export function ProjectsBrowser({
  items,
  categories,
}: {
  items: Item[];
  categories: { slug: string; label: string }[];
}) {
  const params = useSearchParams();
  // Admite enlaces como /proyectos?categoria=retail (redirecciones del sitio anterior y del inicio).
  const [filter, setFilter] = useState(() => {
    const c = params.get('categoria');
    return c && categories.some((x) => x.slug === c) ? c : 'all';
  });

  const update = (f: string) => {
    const p = new URLSearchParams(window.location.search);
    p.delete('vista');
    p.delete('estudio');
    if (f === 'all') p.delete('categoria');
    else p.set('categoria', f);
    const q = p.toString();
    window.history.replaceState(null, '', q ? `?${q}` : window.location.pathname);
  };

  const shown = useMemo(
    () => (filter === 'all' ? items : items.filter((i) => i.category === filter)),
    [items, filter],
  );

  return (
    <div>
      <div className="mb-12 sm:mb-16">
        <FilterBar
          value={filter}
          onChange={(f) => {
            setFilter(f);
            update(f);
          }}
          options={[
            { slug: 'all', label: 'Todos', count: items.length },
            ...categories.map((c) => ({
              slug: c.slug,
              label: c.label,
              count: items.filter((i) => i.category === c.slug).length,
            })),
          ]}
        />
      </div>

      {shown.length === 0 && <p className="text-stone">No hay proyectos en esta categoría.</p>}

      <div className="space-y-[clamp(4rem,8vw,7rem)]">
        {GROUPS.map((g) => {
          const list = shown.filter((i) => i.studio === g.id);
          if (list.length === 0) return null;
          return (
            <section key={g.id} aria-labelledby={`g-${g.id}`}>
              <div className="border-ink border-t-2 pt-6">
                <h2
                  id={`g-${g.id}`}
                  className="display text-[clamp(1.75rem,1.2rem+2vw,3rem)] leading-[1.05] font-extrabold"
                >
                  {g.title}
                </h2>
                <p className="label text-stone mt-3">{g.note}</p>
              </div>
              <ul className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
                {list.map((p) => (
                  <li key={p.slug}>
                    <TransitionLink
                      href={`/proyectos/${p.slug}`}
                      data-cursor="ver"
                      className="group block"
                    >
                      <div className="bg-bone-2 relative aspect-[4/3] overflow-hidden">
                        <PhotoFrame
                          src={p.thumb.src}
                          blur={p.thumb.blur}
                          alt={`${p.title}, proyecto de MD&C Arquitectos`}
                          sizes="(min-width: 1024px) 22vw, (min-width: 640px) 46vw, 92vw"
                          imgClassName="transition-transform duration-[1400ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
                        />
                      </div>
                      <p className="label text-stone mt-4">
                        {[p.categoryLabel, p.location, p.year].filter(Boolean).join(' · ')}
                      </p>
                      <h3 className="display mt-2 text-[clamp(1.125rem,1rem+0.5vw,1.375rem)] leading-tight font-extrabold">
                        {p.title}
                      </h3>
                    </TransitionLink>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}
