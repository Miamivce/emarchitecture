'use client';

import { useEffect, useRef, useState } from 'react';

type Scene = { start(): void; stop(): void; resize(): void };

const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Calls back with whether the element is on screen, and whether it is close to coming on screen. */
function useVisibility(ref: React.RefObject<HTMLElement | null>) {
  const [onScreen, setOnScreen] = useState(false);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const a = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting));
    const b = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: '100% 0px' });
    a.observe(el);
    b.observe(el);
    return () => {
      a.disconnect();
      b.disconnect();
    };
  }, [ref]);
  return { onScreen, near };
}

function useResize(scene: React.RefObject<Scene | null>) {
  useEffect(() => {
    const onResize = () => scene.current?.resize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [scene]);
}

// edges fade into the page so one section melts into the next while scrolling
const edgeMask = 'linear-gradient(to bottom, transparent 0, #000 12%, #000 86%, transparent 100%)';

/** Home: window and louvre light drifting across the concrete wall. */
export function LightStudyBackground() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<Scene | null>(null);
  const { onScreen } = useVisibility(canvas);
  const visible = useRef(onScreen);
  visible.current = onScreen;
  useResize(scene);

  useEffect(() => {
    let cancelled = false;
    import('@/lib/lightStudy').then(({ createLightStudy }) => {
      if (cancelled || !canvas.current) return;
      scene.current = createLightStudy(canvas.current, { reduce: reduceMotion() });
      if (visible.current) scene.current?.start();
    });
    return () => {
      cancelled = true;
      scene.current?.stop();
    };
  }, []);

  useEffect(() => {
    if (onScreen) scene.current?.start();
    else scene.current?.stop();
  }, [onScreen]);

  return (
    <canvas
      ref={canvas}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ maskImage: 'linear-gradient(to bottom, #000 80%, transparent 100%)' }}
    />
  );
}

/**
 * Portfolio: the Vijverhuis model. Code and geometry are pre-downloaded a few seconds after the
 * landing page settles; the scene is built on the GPU when the visitor scrolls close to it, and
 * only renders while it is on screen.
 */
export function VijverhuisBackground() {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<Scene | null>(null);
  const loading = useRef(false);
  const [ready, setReady] = useState(false);
  const { onScreen, near } = useVisibility(wrap);
  useResize(scene);

  useEffect(() => {
    const id = window.setTimeout(() => {
      import('@/lib/vijverhuisScene').catch(() => {});
      fetch('/vijverhuis/model.bin').catch(() => {});
    }, 4000);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    if (!near || loading.current || !canvas.current) return;
    loading.current = true;
    const el = canvas.current;
    // phones and low-core machines skip ambient occlusion and bloom
    const lite = matchMedia('(max-width: 800px)').matches || (navigator.hardwareConcurrency || 8) <= 4;
    import('@/lib/vijverhuisScene')
      .then(({ createVijverhuis }) => createVijverhuis(el, { reduce: reduceMotion(), lite }))
      .then((s: Scene) => {
        scene.current = s;
        setReady(true);
      })
      .catch(() => {
        // no WebGL2 or a failed download: the plain concrete background stays
      });
  }, [near]);

  useEffect(() => {
    if (onScreen && ready) scene.current?.start();
    else scene.current?.stop();
  }, [onScreen, ready]);

  return (
    <div
      ref={wrap}
      aria-hidden="true"
      className={`absolute inset-0 pointer-events-none transition-opacity duration-1000 ${ready ? 'opacity-100' : 'opacity-0'}`}
      style={{ maskImage: edgeMask }}
    >
      <canvas ref={canvas} className="absolute inset-0 w-full h-full" />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(#faf9f7 0%, rgba(250,249,247,.55) 18%, rgba(250,249,247,0) 42%, rgba(250,249,247,0) 70%, rgba(250,249,247,.6) 92%, #faf9f7), radial-gradient(130% 90% at 50% 60%, rgba(250,249,247,0) 55%, rgba(250,249,247,.7))',
        }}
      />
    </div>
  );
}
