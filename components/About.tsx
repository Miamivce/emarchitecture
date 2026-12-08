import Image from 'next/image';

const SERVICES = [
  'Residential Architecture',
  'Commercial Design',
  'Renovation & Restoration',
  'Interior Architecture',
  'Design Consultation',
];

export default function About() {
  return (
    <div className="relative min-h-screen flex items-center justify-center px-6 md:px-12 pt-28 pb-24 md:py-24">
      <div className="relative z-10 w-full max-w-5xl grid md:grid-cols-[5fr_6fr] gap-10 md:gap-16 items-center">
        <div className="reveal relative mx-auto w-[78%] max-w-[320px] md:w-full md:max-w-[440px] aspect-[3/4] overflow-hidden">
          <Image
            src="/images/about-portrait.jpg"
            alt="Portrait of the architect behind EM Architecture"
            fill
            sizes="(min-width: 768px) 440px, 78vw"
            className="object-cover"
          />
        </div>

        <div className="text-center md:text-left">
          <h2
            className="reveal font-serif text-3xl md:text-4xl font-light tracking-tight text-foreground"
          >
            About
          </h2>
          <div style={{ transitionDelay: '0.1s' }} className="reveal mt-6 h-px w-12 bg-foreground/20 mx-auto md:mx-0" />

          <p style={{ transitionDelay: '0.2s' }}
            className="reveal mt-8 text-base sm:text-lg font-light leading-relaxed text-foreground/70 max-w-xl mx-auto md:mx-0"
          >
            EM Architecture is a high-end architectural design studio based in Brasschaat and Antwerp,
            dedicated to creating exceptional spaces that balance timeless sophistication with contemporary vision.
          </p>
          <p style={{ transitionDelay: '0.3s' }}
            className="reveal mt-5 text-base sm:text-lg font-light leading-relaxed text-foreground/70 max-w-xl mx-auto md:mx-0"
          >
            With a meticulous attention to detail and a deep understanding of materiality, light, and form,
            we craft architectural solutions that are both beautiful and enduring.
          </p>

          <div style={{ transitionDelay: '0.4s' }} className="reveal mt-12 grid sm:grid-cols-2 gap-8 max-w-xl mx-auto md:mx-0">
            <div>
              <h3 className="text-xs tracking-[0.25em] uppercase text-foreground/45 font-light mb-4">Services</h3>
              <ul className="space-y-1.5 text-sm sm:text-base font-light text-foreground/70">
                {SERVICES.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-xs tracking-[0.25em] uppercase text-foreground/45 font-light mb-4">Areas served</h3>
              <p className="text-sm sm:text-base font-light leading-relaxed text-foreground/70">
                Brasschaat, Antwerp, Antwerpen, and surrounding regions in Belgium
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
