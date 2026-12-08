'use client';

import { useEffect, useState } from 'react';
import MenuNavigation from '@/components/MenuNavigation';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Portfolio from '@/components/Portfolio';
import Contact from '@/components/Contact';
import { LightStudyBackground, VijverhuisBackground } from '@/components/Backdrop';

const SECTIONS = ['home', 'about', 'portfolio', 'contact'] as const;

export default function Home() {
  const [activeSection, setActiveSection] = useState('home');

  // the section that fills most of the screen is the active one in the menu
  useEffect(() => {
    const seen = new Map<string, number>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => seen.set(e.target.id, e.intersectionRatio));
        let best = 'home';
        let max = 0;
        seen.forEach((ratio, id) => {
          if (ratio > max) {
            max = ratio;
            best = id;
          }
        });
        if (max > 0) setActiveSection(best);
      },
      { threshold: [0, 0.2, 0.4, 0.6, 0.8, 1] }
    );
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // fade sections in the first time they scroll into view (CSS does the animation)
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add('in');
          io.unobserve(e.target);
        }),
      { threshold: 0.15 }
    );
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <MenuNavigation activeSection={activeSection} />
      <main id="main-content" className="relative z-10">
        <section id="home" aria-label="Home section" className="relative">
          <LightStudyBackground />
          <Hero />
        </section>
        <section id="about" aria-label="About section">
          <About />
        </section>
        <section id="portfolio" aria-label="Portfolio section" className="relative">
          <VijverhuisBackground />
          <Portfolio />
        </section>
        <section id="contact" aria-label="Contact section">
          <Contact />
        </section>
      </main>
    </>
  );
}
