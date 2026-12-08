'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

const SERVICES = [
  'Residential Architecture',
  'Commercial Design',
  'Renovation & Restoration',
  'Interior Architecture',
  'Design Consultation',
];

// the photo dissolves into the page on every side: no frame, no hard edge
const feather = 'radial-gradient(ellipse closest-side at 50% 50%, #000 48%, rgba(0,0,0,.7) 68%, rgba(0,0,0,.25) 86%, transparent 100%)';

const rise = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as const },
});

export default function About() {
  return (
    <div className="relative min-h-screen flex items-center justify-center px-6 md:px-12 pt-28 pb-24 md:py-24">
      <div className="relative z-10 w-full max-w-5xl grid md:grid-cols-[5fr_6fr] gap-4 md:gap-10 items-center">
        <motion.div
          className="relative mx-auto w-[88%] max-w-[360px] md:w-full md:max-w-[480px] aspect-[3/4]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1.4 }}
        >
          <Image
            src="/images/about-portrait.jpg"
            alt="Portrait of the architect behind EM Architecture"
            fill
            sizes="(min-width: 768px) 480px, 88vw"
            className="object-cover mix-blend-multiply"
            style={{ maskImage: feather, WebkitMaskImage: feather, filter: 'contrast(.92) brightness(1.04)' }}
          />
        </motion.div>

        <div className="text-center md:text-left">
          <motion.h2
            {...rise(0)}
            className="font-serif text-3xl md:text-4xl font-light tracking-tight text-foreground"
          >
            About
          </motion.h2>
          <motion.div {...rise(0.1)} className="mt-6 h-px w-12 bg-foreground/20 mx-auto md:mx-0" />

          <motion.p
            {...rise(0.2)}
            className="mt-8 text-base sm:text-lg font-light leading-relaxed text-foreground/70 max-w-xl mx-auto md:mx-0"
          >
            EM Architecture is a high-end architectural design studio based in Brasschaat and Antwerp,
            dedicated to creating exceptional spaces that balance timeless sophistication with contemporary vision.
          </motion.p>
          <motion.p
            {...rise(0.3)}
            className="mt-5 text-base sm:text-lg font-light leading-relaxed text-foreground/70 max-w-xl mx-auto md:mx-0"
          >
            With a meticulous attention to detail and a deep understanding of materiality, light, and form,
            we craft architectural solutions that are both beautiful and enduring.
          </motion.p>

          <motion.div {...rise(0.4)} className="mt-12 grid sm:grid-cols-2 gap-8 max-w-xl mx-auto md:mx-0">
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
          </motion.div>
        </div>
      </div>
    </div>
  );
}
