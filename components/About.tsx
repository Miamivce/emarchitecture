import Image from 'next/image';
import type { Dict } from '@/lib/i18n';

export default function About({ t }: { t: Dict }) {
  const a = t.about;
  return (
    <div className="relative min-h-screen flex items-center justify-center px-6 md:px-12 pt-28 pb-24 md:py-24">
      <div className="relative z-10 w-full max-w-5xl grid md:grid-cols-[5fr_6fr] gap-10 md:gap-16 items-center">
        <div className="reveal relative mx-auto w-[78%] max-w-[320px] md:w-full md:max-w-[440px] aspect-[3/4] overflow-hidden">
          <Image
            src="/images/about-portrait.jpg"
            alt={a.alt}
            fill
            sizes="(min-width: 768px) 440px, 78vw"
            className="object-cover"
          />
        </div>

        <div className="text-center md:text-left">
          <h2
            className="reveal font-serif text-3xl md:text-4xl font-light tracking-tight text-foreground"
          >
            {a.title}
          </h2>
          <div style={{ transitionDelay: '0.1s' }} className="reveal mt-6 h-px w-12 bg-foreground/20 mx-auto md:mx-0" />

          <p style={{ transitionDelay: '0.2s' }}
            className="reveal mt-8 text-base sm:text-lg font-light leading-relaxed text-foreground/70 max-w-xl mx-auto md:mx-0"
          >
            {a.p1}
          </p>
          <p style={{ transitionDelay: '0.3s' }}
            className="reveal mt-5 text-base sm:text-lg font-light leading-relaxed text-foreground/70 max-w-xl mx-auto md:mx-0"
          >
            {a.p2}
          </p>

          <div style={{ transitionDelay: '0.4s' }} className="reveal mt-12 grid sm:grid-cols-2 gap-8 max-w-xl mx-auto md:mx-0">
            <div>
              <h3 className="text-xs tracking-[0.25em] uppercase text-foreground/45 font-light mb-4">{a.servicesTitle}</h3>
              <ul className="space-y-1.5 text-sm sm:text-base font-light text-foreground/70">
                {a.services.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xs tracking-[0.25em] uppercase text-foreground/45 font-light mb-4">{a.areasTitle}</h3>
              <p className="text-sm sm:text-base font-light leading-relaxed text-foreground/70">
                {a.areas}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
