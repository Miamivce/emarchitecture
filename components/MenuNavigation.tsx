import { DICT, PATH, type Lang } from '@/lib/i18n';

const SECTIONS = ['home', 'about', 'portfolio', 'contact'] as const;
const LANGS: Lang[] = ['en', 'nl'];

/** Plain anchor links: they work without JavaScript and crawlers can follow them. */
export default function MenuNavigation({ activeSection, lang }: { activeSection: string; lang: Lang }) {
  const t = DICT[lang].nav;
  return (
    <nav className="rise fixed top-0 inset-x-0 md:left-auto z-50 px-4 pt-5 pb-8 md:p-12 bg-gradient-to-b from-background/90 via-background/60 to-transparent md:bg-none" style={{ animationDelay: '0.5s' }} aria-label={t.label}>
      <ul className="flex flex-wrap md:flex-col justify-center md:items-end gap-x-5 gap-y-2 md:gap-6 text-[0.6rem] sm:text-[0.66rem] font-medium tracking-[0.26em] md:tracking-[0.3em] uppercase">
        {SECTIONS.map((id) => {
          const active = activeSection === id;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active ? 'true' : undefined}
                className={`relative font-light transition-colors duration-300 ${
                  active ? 'text-foreground' : 'text-foreground/55 hover:text-foreground/80 active:text-foreground'
                }`}
              >
                <span
                  className={`absolute -left-2 sm:-left-3 top-1/2 -translate-y-1/2 w-1 sm:w-1.5 h-1 sm:h-1.5 bg-accent transition-opacity duration-300 ${
                    active ? 'opacity-100' : 'opacity-0'
                  }`}
                />
                {t[id]}
              </a>
            </li>
          );
        })}
        <li className="md:mt-3 flex gap-2 text-[0.6rem] sm:text-[0.64rem] tracking-[0.26em] font-medium" aria-label={t.language}>
          {LANGS.map((l, i) => (
            <span key={l} className="flex gap-2">
              {i > 0 && <span className="text-foreground/20">/</span>}
              <a
                href={PATH[l]}
                hrefLang={l}
                lang={l}
                aria-current={l === lang ? 'page' : undefined}
                className={`transition-colors duration-300 ${
                  l === lang ? 'text-foreground' : 'text-foreground/55 hover:text-foreground/80'
                }`}
              >
                {l}
              </a>
            </span>
          ))}
        </li>
      </ul>
    </nav>
  );
}
