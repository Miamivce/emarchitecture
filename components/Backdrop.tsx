'use client';

import { useEffect, useRef, useState } from 'react';

type Scene = { start(): void; stop(): void; resize(): void };

interface BackdropProps {
  activeSection: string;
}

/**
 * Full-screen animated backgrounds behind the page content.
 * Home: the light study (louvre shadows on concrete).
 * Portfolio: the Vijverhuis model. It's pre-downloaded a few seconds after the landing page settles
 * and only built on the GPU when the visitor opens Portfolio.
 */
export default function Backdrop({ activeSection }: BackdropProps) {
  const lightRef = useRef<HTMLCanvasElement>(null);
  const modelRef = useRef<HTMLCanvasElement>(null);
  const light = useRef<Scene | null>(null);
  const model = useRef<Scene | null>(null);
  const modelLoading = useRef<Promise<void> | null>(null);
  const section = useRef(activeSection);
  section.current = activeSection;
  const [modelReady, setModelReady] = useState(false);

  const showLight = activeSection === 'home';
  const showModel = activeSection === 'portfolio';

  // light study: cheap, start straight away
  useEffect(() => {
    if (!lightRef.current) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let cancelled = false;
    import('@/lib/lightStudy').then(({ createLightStudy }) => {
      if (cancelled || !lightRef.current) return;
      light.current = createLightStudy(lightRef.current, { reduce });
      if (section.current === 'home') light.current?.start();
    });
    return () => {
      cancelled = true;
      light.current?.stop();
    };
  }, []);

  const loadModel = () => {
    if (modelLoading.current || !modelRef.current) return modelLoading.current;
    const canvas = modelRef.current;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    // phones and low-core machines skip ambient occlusion and bloom
    const lite = matchMedia('(max-width: 800px)').matches || (navigator.hardwareConcurrency || 8) <= 4;
    modelLoading.current = import('@/lib/vijverhuisScene')
      .then(({ createVijverhuis }) => createVijverhuis(canvas, { reduce, lite }))
      .then((scene: Scene) => {
        model.current = scene;
        setModelReady(true);
      })
      .catch(() => {
        // no WebGL2 or a failed download: the plain concrete background stays
      });
    return modelLoading.current;
  };

  // once the landing page has settled, pre-download the model code and geometry (no GPU work yet)
  useEffect(() => {
    const id = window.setTimeout(() => {
      import('@/lib/vijverhuisScene').catch(() => {});
      fetch('/vijverhuis/model.bin').catch(() => {});
    }, 4000);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    if (showLight) light.current?.start();
    else light.current?.stop();
  }, [showLight]);

  useEffect(() => {
    if (showModel) {
      if (model.current) model.current.start();
      else loadModel();
    } else {
      model.current?.stop();
    }
  }, [showModel, modelReady]);

  useEffect(() => {
    const onResize = () => {
      light.current?.resize();
      model.current?.resize();
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <div className="fixed inset-0 z-[1] pointer-events-none" aria-hidden="true">
      <canvas
        ref={lightRef}
        className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ${showLight ? 'opacity-100' : 'opacity-0'}`}
      />
      <canvas
        ref={modelRef}
        className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ${showModel && modelReady ? 'opacity-100' : 'opacity-0'}`}
      />
      {/* soft wash at top and bottom so the model scene sinks into the page */}
      <div
        className={`absolute inset-0 transition-opacity duration-1000 ${showModel && modelReady ? 'opacity-100' : 'opacity-0'}`}
        style={{
          background:
            'linear-gradient(#faf9f7 0%, rgba(250,249,247,.55) 18%, rgba(250,249,247,0) 42%, rgba(250,249,247,0) 70%, rgba(250,249,247,.6) 92%, #faf9f7), radial-gradient(130% 90% at 50% 60%, rgba(250,249,247,0) 55%, rgba(250,249,247,.7))',
        }}
      />
    </div>
  );
}
