import Image from 'next/image';
import type { Dict } from '@/lib/i18n';

export default function About({ t }: { t: Dict }) {
  const a = t.about;
  return (
    <div className="relative min-h-screen flex items-center justify-center px-6 md:px-12 pt-28 pb-24 md:py-24">
      <div className="relative z-10 w-full max-w-5xl grid md:grid-cols-[5fr_6fr] gap-10 md:gap-16 items-center">
        <div className="reveal relative mx-auto w-[58%] max-w-[240px] md:w-[75%] md:max-w-[330px] aspect-[3/4] overflow-hidden">
          <Image
            src="/images/about-portrait.jpg"
            alt={a.alt}
            fill
            sizes="(min-width: 768px) 330px, 58vw"
            className="object-cover"
          />
        </div>

        <div className="text-center md:text-left">
          <h2
            className="reveal font-serif text-2xl md:text-3xl font-light tracking-[0.06em] text-foreground"
          >
            {a.title}
          </h2>
          <div style={{ transitionDelay: '0.1s' }} className="reveal mt-6 h-px w-12 bg-foreground/20 mx-auto md:mx-0" />

          <p style={{ transitionDelay: '0.2s' }}
            className="reveal mt-8 text-[1rem] sm:text-[1.08rem] font-light leading-[1.85] tracking-[0.02em] text-foreground/80 max-w-xl mx-auto md:mx-0"
          >
            {a.p1}
          </p>
          <p style={{ transitionDelay: '0.3s' }}
            className="reveal mt-5 text-[1rem] sm:text-[1.08rem] font-light leading-[1.85] tracking-[0.02em] text-foreground/80 max-w-xl mx-auto md:mx-0"
          >
            {a.p2}
          </p>

          <div style={{ transitionDelay: '0.4s' }} className="reveal mt-12 grid sm:grid-cols-2 gap-8 max-w-xl mx-auto md:mx-0">
            <div>
              <h3 className="text-[0.7rem] font-medium tracking-[0.35em] uppercase text-foreground/60 font-light mb-4">{a.servicesTitle}</h3>
              <ul className="space-y-1.5 text-[0.95rem] sm:text-base tracking-[0.02em] font-light text-foreground/80">
                {a.services.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-[0.7rem] font-medium tracking-[0.35em] uppercase text-foreground/60 font-light mb-4">{a.areasTitle}</h3>
              <p className="text-[0.95rem] sm:text-base font-light leading-[1.8] tracking-[0.02em] text-foreground/80">
                {a.areas}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
