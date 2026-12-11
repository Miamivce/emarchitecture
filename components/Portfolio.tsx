import type { Dict } from '@/lib/i18n';

/** The Vijverhuis model itself is drawn by <Backdrop/>; this is the copy that sits above it. */
export default function Portfolio({ t }: { t: Dict }) {
  return (
    <div className="relative min-h-screen flex flex-col items-center px-6 md:px-12 pt-[17vh] sm:pt-[12vh]">
      <div className="relative z-10 text-center max-w-4xl">
        <h2
          className="reveal font-serif font-light text-3xl sm:text-4xl md:text-5xl tracking-tight text-foreground mb-5 md:mb-6"
        >
          Vijverhuis
        </h2>

        <p
          className="reveal text-xs sm:text-sm md:text-base tracking-[0.25em] sm:tracking-[0.3em] uppercase text-foreground/60 font-light"
         style={{ transitionDelay: '0.15s' }}>
          {t.portfolio.type}
        </p>

        <div
          className="reveal mt-8 md:mt-10"
         style={{ transitionDelay: '0.5s' }}>
          <div className="w-16 md:w-24 h-px bg-foreground/20 mx-auto mb-6 md:mb-8" />
          <p lang="en" className="font-serif italic font-light text-xl sm:text-2xl md:text-3xl leading-snug text-foreground/75">
            {t.portfolio.quote}
          </p>
          <p className="mt-4 md:mt-5 max-w-md mx-auto text-sm sm:text-base font-light leading-relaxed text-foreground/55 text-balance">
            {t.portfolio.line}
          </p>
        </div>
      </div>
    </div>
  );
}
