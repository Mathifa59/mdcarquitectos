import Image from 'next/image';
import type { Client } from '@/content/clients';

/**
 * Franja de clientes que gira con sus logos en pequeño (solo los que tienen logo). Los logos del sitio
 * anterior miden 126 px: se muestran a ese tamaño o menos para que no se vean pixelados.
 */
export function BrandMarquee({ clients }: { clients: readonly Client[] }) {
  const logos = clients.filter((c) => c.logo);
  const row = (
    <ul className="flex shrink-0 items-center" aria-hidden="true">
      {logos.map((c) => (
        <li key={c.name} className="px-[clamp(1.5rem,3.2vw,3.5rem)]">
          <span className="relative block h-11 w-28 sm:h-12 sm:w-32">
            <Image src={c.logo!} alt="" fill sizes="128px" className="object-contain" />
          </span>
        </li>
      ))}
    </ul>
  );
  return (
    <section
      id="marcas"
      aria-label="Clientes con los que hemos trabajado"
      className="marquee border-ink/15 bg-bone relative overflow-hidden border-y py-8 sm:py-10"
    >
      <p className="sr-only">Clientes: {clients.map((c) => c.name).join(', ')}.</p>
      <div
        className="marquee-track flex w-max"
        style={{ ['--marquee-time' as string]: `${logos.length * 2.6}s` }}
      >
        {row}
        {row}
      </div>
    </section>
  );
}
