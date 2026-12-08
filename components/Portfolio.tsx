'use client';

import { motion } from 'framer-motion';

/** The Vijverhuis model itself is drawn by <Backdrop/>; this is the copy that sits above it. */
export default function Portfolio() {
  return (
    <div className="relative min-h-screen flex flex-col items-center px-6 md:px-12 pt-[17vh] sm:pt-[12vh]">
      <div className="relative z-10 text-center max-w-4xl">
        <motion.h2
          className="font-serif font-light text-3xl sm:text-4xl md:text-5xl tracking-tight text-foreground mb-5 md:mb-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
        >
          Vijverhuis
        </motion.h2>

        <motion.p
          className="text-xs sm:text-sm md:text-base tracking-[0.25em] sm:tracking-[0.3em] uppercase text-foreground/60 font-light"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          Residential
        </motion.p>

        <motion.div
          className="mt-8 md:mt-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <div className="w-16 md:w-24 h-px bg-foreground/20 mx-auto mb-6 md:mb-8" />
          <p className="font-serif italic font-light text-xl sm:text-2xl md:text-3xl leading-snug text-foreground/75">
            Measure twice, publish once.
          </p>
          <p className="mt-4 md:mt-5 max-w-md mx-auto text-sm sm:text-base font-light leading-relaxed text-foreground/55 text-balance">
            We share a project once every detail is right. More coming soon.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
