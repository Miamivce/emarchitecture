'use client';

import { motion } from 'framer-motion';

/** The Vijverhuis model itself is drawn by <Backdrop/>; this is the copy that sits above it. */
export default function Portfolio() {
  return (
    <div className="relative h-screen flex flex-col items-center px-6 md:px-12 pt-[17vh] sm:pt-[12vh]">
      <div className="relative z-10 text-center max-w-4xl">
        <motion.h2
          className="font-serif font-light text-3xl sm:text-4xl md:text-5xl tracking-tight text-foreground mb-5 md:mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Vijverhuis
        </motion.h2>

        <motion.p
          className="text-xs sm:text-sm md:text-base tracking-[0.25em] sm:tracking-[0.3em] uppercase text-foreground/60 font-light"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          Residential
        </motion.p>

        <motion.div
          className="mt-8 md:mt-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <div className="w-16 md:w-24 h-px bg-foreground/20 mx-auto mb-6 md:mb-8" />
          <figure className="max-w-xl mx-auto">
            <blockquote className="font-serif italic font-light text-lg sm:text-xl md:text-2xl leading-snug text-foreground/75 text-balance">
              &ldquo;When we build, let us think that we build for ever.&rdquo;
            </blockquote>
            <figcaption className="mt-3 text-[10px] sm:text-xs tracking-[0.2em] uppercase text-foreground/45 font-light">
              John Ruskin
            </figcaption>
          </figure>
          <p className="mt-5 md:mt-6 text-xs sm:text-sm tracking-[0.15em] sm:tracking-[0.2em] uppercase text-foreground/45 font-light">
            Our portfolio grows one finished project at a time
          </p>
        </motion.div>
      </div>
    </div>
  );
}
