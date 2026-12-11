import Logo from '@/components/Logo';
import type { Dict } from '@/lib/i18n';

export default function Hero({ t }: { t: Dict }) {
  return (
    <div className="relative h-screen flex items-center justify-center px-6 md:px-12">
      <div className="relative z-10 text-center max-w-4xl px-4">
        <div className="rise"
        >
          <h1 className="text-foreground mb-8 md:mb-10">
            <span className="sr-only">EM Architecture</span>
            <Logo className="mx-auto w-[min(80vw,540px)] h-auto" />
          </h1>
        </div>

        <div
          className="rise space-y-3 md:space-y-4"
         style={{ animationDelay: '0.2s' }}>
          <p className="text-sm sm:text-base md:text-lg tracking-[0.25em] sm:tracking-[0.3em] uppercase text-foreground/70 font-light">
            {t.hero.role}
          </p>
          <p className="text-xs sm:text-sm md:text-base tracking-[0.15em] sm:tracking-[0.2em] uppercase text-foreground/50 font-light">
            {t.hero.place}
          </p>
        </div>

        <div
          className="rise mt-12 md:mt-16"
         style={{ animationDelay: '0.8s' }}>
          <div className="w-16 md:w-24 h-px bg-foreground/20 mx-auto" />
        </div>
      </div>
    </div>
  );
}
