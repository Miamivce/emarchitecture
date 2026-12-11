'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';

type Scene = { start(): void; stop(): void; resize(): void; destroy(): void };

const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Calls back with whether the element is on screen, and whether it is close to coming on screen. */
function useVisibility(ref: React.RefObject<HTMLElement | null>) {
  const [onScreen, setOnScreen] = useState(false);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // a section that only touches the screen edge counts as intersecting, so ask for 1% real overlap
    const a = new IntersectionObserver((entries) => {
      const e = entries[entries.length - 1]; // several can arrive at once: the last is current
      setOnScreen(e.intersectionRatio >= 0.01);
    }, { threshold: [0, 0.01] });
    const b = new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && setNear(true), {
      rootMargin: '100% 0px',
    });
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

const noop = () => () => {};

/** Live result of a media query; false during server render. */
function useMedia(query: string) {
  return useSyncExternalStore(
    (cb) => {
      const mq = matchMedia(query);
      mq.addEventListener('change', cb);
      return () => mq.removeEventListener('change', cb);
    },
    () => matchMedia(query).matches,
    () => false
  );
}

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
      scene.current?.destroy();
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
    />
  );
}

/**
 * Portfolio: the Vijverhuis as a pre-rendered, seamlessly looping film (24 s).
 * Best-practice background video: a light poster shows at once; the video (AV1, H.264 fallback,
 * separate portrait cut for phones) only downloads when the visitor scrolls near, plays only
 * while on screen, and is skipped entirely for reduced-motion and data-saver users.
 */
// landscape: 2560x1440 (AV1, HEVC) and 1920x1080 (H.264); portrait: 1080x1920
const CODECS = {
  land: { av1: 'av01.0.12M.08', hevc: 'hvc1.1.6.L150.B0', h264: 'avc1.640032' },
  port: { av1: 'av01.0.08M.08', hevc: 'hvc1.1.6.L120.B0', h264: 'avc1.640032' },
} as const;

export function VijverhuisBackground() {
  const wrap = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const { onScreen, near } = useVisibility(wrap);
  const portrait = useMedia('(orientation: portrait)');
  const reduced = useMedia('(prefers-reduced-motion: reduce)');
  const saveData = useSyncExternalStore(
    noop,
    () => !!(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData,
    () => true
  );
  // which cut is actually playing; a new cut remounts the video (key) and starts hidden again
  const [playingCut, setPlayingCut] = useState<string | null>(null);

  const cut = portrait ? 'port' : 'land';
  const load = !reduced && !saveData && near;
  const playing = playingCut === cut;

  useEffect(() => {
    const v = video.current;
    if (!v || !load) return;
    if (onScreen) v.play().catch(() => {});
    else v.pause();
  }, [onScreen, load, cut]);

  return (
    <div ref={wrap} aria-hidden="true" className="absolute inset-0 pointer-events-none">
      <picture>
        <source media="(orientation: portrait)" srcSet="/vijverhuis/poster-port.webp" type="image/webp" />
        <img
          src="/vijverhuis/poster-land.webp"
          alt=""
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover"
        />
      </picture>
      {load && (
        <video
          key={cut}
          ref={video}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${playing ? 'opacity-100' : 'opacity-0'}`}
          muted
          loop
          playsInline
          preload="none"
          disablePictureInPicture
          onPlaying={() => setPlayingCut(cut)}
        >
          {/* AV1 first (smallest), HEVC for Safari on Macs and iPhones without AV1, H.264 as the last resort */}
          <source src={`/vijverhuis/${cut}-3.av1.mp4`} type={`video/mp4; codecs="${CODECS[cut].av1}"`} />
          <source src={`/vijverhuis/${cut}-3.hevc.mp4`} type={`video/mp4; codecs="${CODECS[cut].hevc}"`} />
          <source src={`/vijverhuis/${cut}-3.h264.mp4`} type={`video/mp4; codecs="${CODECS[cut].h264}"`} />
        </video>
      )}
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
