import Logo from '@/components/Logo';
import type { Dict } from '@/lib/i18n';

export default function Hero({ t }: { t: Dict }) {
  return (
    <div className="relative h-screen flex items-center justify-center px-6 md:px-12">
      <div className="relative z-10 text-center max-w-4xl px-4">
        <div className="rise"
        >
          <h1 className="text-[#4d4943] mb-8 md:mb-10">
            <span className="sr-only">EM Architecture, {t.hero.role}</span>
            <Logo className="mx-auto w-[min(80vw,540px)] h-auto" />
          </h1>
        </div>

        <div
          className="rise space-y-3 md:space-y-4"
         style={{ animationDelay: '0.2s' }}>
          <p className="text-[0.64rem] sm:text-[0.7rem] font-medium tracking-[0.32em] sm:tracking-[0.36em] uppercase text-foreground/60 font-light">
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
