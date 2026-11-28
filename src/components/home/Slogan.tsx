import { slogan } from '@/content/home';

/** Eslogan de marca a gran escala sobre negro carbón: el sello de cierre de la propuesta de valor. */
export function Slogan() {
  return (
    <section
      data-header-theme="dark"
      aria-label="Eslogan"
      className="bg-ink text-bone border-bone/10 border-y py-[clamp(5rem,11vw,10rem)]"
    >
      <div className="shell">
        <p className="label text-bone/60 mb-10 tracking-[0.6em] sm:mb-14">{slogan.wordmark}</p>
        <p className="text-[clamp(2.5rem,1rem+7.4vw,8.25rem)] leading-[0.98] font-extrabold tracking-[-0.045em]">
          {slogan.lines.map((l) => (
            <span key={l} className="block">
              {l}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
