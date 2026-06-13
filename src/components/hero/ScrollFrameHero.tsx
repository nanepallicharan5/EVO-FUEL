import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Send, Sparkles } from "lucide-react";
import { TELEGRAM_URL } from "@/lib/telegram";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const FRAME_BASE =
  "https://hyosyxuqwyvryxmuyobi.supabase.co/storage/v1/object/public/frames";
const FRAME_COUNT = 184;
const FRAME_SUFFIX = "_delay-0.043s.webp";
const INITIAL_BATCH = 18;
const WINDOW_RADIUS = 30; // frames to keep loaded around current

function frameUrl(i: number) {
  return `${FRAME_BASE}/frame_${String(i).padStart(3, "0")}${FRAME_SUFFIX}`;
}

type FrameBitmap = ImageBitmap | HTMLImageElement;

// Deterministic pseudo-random for SSR-safe particle positions
function seeded(i: number, salt: number) {
  const x = Math.sin(i * 9301 + salt * 49297) * 233280;
  return x - Math.floor(x);
}

export function ScrollFrameHero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<(FrameBitmap | null)[]>(
    Array(FRAME_COUNT).fill(null),
  );
  const loadingRef = useRef<Set<number>>(new Set());
  const progressObj = useRef({ frame: 0 });
  const loadedCountRef = useRef(0);
  const [pct, setPct] = useState(0);
  const [ready, setReady] = useState(false);

  // Load a single frame as ImageBitmap when supported, else HTMLImageElement.
  // Bitmaps are cheaper to draw and can be decoded off-main-thread.
  const loadFrame = (i: number): Promise<void> => {
    if (framesRef.current[i] || loadingRef.current.has(i)) return Promise.resolve();
    loadingRef.current.add(i);
    const useBitmap = typeof createImageBitmap === "function";
    const url = frameUrl(i);
    const finish = (bmp: FrameBitmap | null) => {
      loadingRef.current.delete(i);
      if (!bmp) return;
      framesRef.current[i] = bmp;
      loadedCountRef.current += 1;
      // Throttle pct updates to avoid noisy re-renders
      const next = Math.round((loadedCountRef.current / FRAME_COUNT) * 100);
      setPct((prev) => (next !== prev ? next : prev));
    };
    if (useBitmap) {
      return fetch(url, { cache: "force-cache" })
        .then((r) => r.blob())
        .then((b) => createImageBitmap(b))
        .then((bmp) => finish(bmp))
        .catch(() => finish(null));
    }
    return new Promise<void>((res) => {
      const img = new Image();
      img.decoding = "async";
      img.src = url;
      img.onload = () => {
        finish(img);
        res();
      };
      img.onerror = () => {
        finish(null);
        res();
      };
    });
  };

  // Initial preload + idle background loader
  useEffect(() => {
    let cancelled = false;
    (async () => {
      await Promise.all(
        Array.from({ length: Math.min(INITIAL_BATCH, FRAME_COUNT) }, (_, i) =>
          loadFrame(i),
        ),
      );
      if (cancelled) return;
      setReady(true);
      drawCurrent();

      // Background load the rest with low priority
      const ric: (cb: () => void) => number =
        (window as any).requestIdleCallback ||
        ((cb: () => void) => window.setTimeout(cb, 32));
      let next = INITIAL_BATCH;
      const tick = () => {
        if (cancelled || next >= FRAME_COUNT) return;
        const batch: Promise<void>[] = [];
        for (let k = 0; k < 4 && next < FRAME_COUNT; k++, next++) {
          batch.push(loadFrame(next));
        }
        Promise.all(batch).then(() => ric(tick));
      };
      ric(tick);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const sizeCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const { clientWidth, clientHeight } = canvas;
    const w = Math.floor(clientWidth * dpr);
    const h = Math.floor(clientHeight * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
  };

  const drawCurrent = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;
    const target = progressObj.current.frame;
    let idx = Math.round(target);
    if (idx < 0) idx = 0;
    if (idx > FRAME_COUNT - 1) idx = FRAME_COUNT - 1;
    // Nearest-loaded fallback to avoid white flashes
    if (!framesRef.current[idx]) {
      let back = idx;
      while (back >= 0 && !framesRef.current[back]) back--;
      let fwd = idx;
      while (fwd < FRAME_COUNT && !framesRef.current[fwd]) fwd++;
      const pickBack =
        back >= 0 && (fwd >= FRAME_COUNT || idx - back <= fwd - idx);
      idx = pickBack ? back : fwd;
    }
    const img = framesRef.current[idx];
    if (!img) return;
    const cw = canvas.width;
    const ch = canvas.height;
    const iw = (img as any).width;
    const ih = (img as any).height;
    const ir = iw / ih;
    const cr = cw / ch;
    let dw = cw,
      dh = ch,
      dx = 0,
      dy = 0;
    if (ir > cr) {
      dh = ch;
      dw = ch * ir;
      dx = (cw - dw) / 2;
    } else {
      dw = cw;
      dh = cw / ir;
      dy = (ch - dh) / 2;
    }
    ctx.drawImage(img as CanvasImageSource, dx, dy, dw, dh);
  };

  // Prefetch frames in a window around the current index
  const ensureWindow = (center: number) => {
    const start = Math.max(0, center - 4);
    const end = Math.min(FRAME_COUNT - 1, center + WINDOW_RADIUS);
    for (let i = start; i <= end; i++) loadFrame(i);
  };

  // GSAP ScrollTrigger setup (scrub smoothing maps scroll → frame index)
  useEffect(() => {
    if (!ready) return;
    sizeCanvas();
    drawCurrent();

    const tween = gsap.to(progressObj.current, {
      frame: FRAME_COUNT - 1,
      ease: "none",
      snap: { frame: 1 },
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.5, // smoothing — eliminates frame jumps
      },
      onUpdate: () => {
        drawCurrent();
        ensureWindow(Math.round(progressObj.current.frame));
      },
    });

    const onResize = () => {
      sizeCanvas();
      drawCurrent();
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", onResize);
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      window.removeEventListener("resize", onResize);
    };
  }, [ready]);

  // Particles: stable seeded values to avoid SSR hydration mismatch
  const particles = Array.from({ length: 22 }, (_, i) => ({
    left: seeded(i, 1) * 100,
    top: seeded(i, 2) * 100,
    size: 1 + Math.floor(seeded(i, 3) * 3),
    dur: 6 + seeded(i, 4) * 5,
    delay: seeded(i, 5) * 5,
  }));

  return (
    <section
      ref={sectionRef}
      className="relative w-full bg-[#050505]"
      style={{ height: "320vh" }}
      aria-label="EvoFuel Whey Protein cinematic hero"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Canvas frame sequence */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full"
          style={{ display: "block" }}
        />

        {/* Cinematic vignette + gold light */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(229,169,59,0.18),transparent_55%),radial-gradient(ellipse_at_50%_100%,rgba(0,0,0,0.95),transparent_60%),radial-gradient(ellipse_at_50%_0%,rgba(0,0,0,0.85),transparent_55%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.55)_0%,transparent_25%,transparent_70%,rgba(0,0,0,0.75)_100%)]" />

        {/* Floating particles (deterministic positions for SSR parity) */}
        <div className="pointer-events-none absolute inset-0">
          {particles.map((p, i) => (
            <span
              key={i}
              className="absolute rounded-full bg-gold/70"
              style={{
                left: `${p.left}%`,
                top: `${p.top}%`,
                width: `${p.size}px`,
                height: `${p.size}px`,
                boxShadow: "0 0 8px rgba(229,169,59,0.7)",
                animation: `float ${p.dur}s ease-in-out ${p.delay}s infinite`,
              }}
            />
          ))}
        </div>

        {/* Content overlay */}
        <div className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-between px-5 py-10 lg:px-12 lg:py-16">
          {/* Top bar */}
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-2 rounded-sm border border-gold/30 bg-black/40 px-3 py-1.5 text-[10px] text-gold backdrop-blur-sm heading-track">
              <Sparkles className="h-3 w-3" />
              EvoFuel · Whey Protein
            </div>
            <div className="hidden items-center gap-2 rounded-sm border border-white/10 bg-black/40 px-3 py-1.5 text-[10px] text-white/70 backdrop-blur-sm heading-track sm:inline-flex">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              Cinematic Reel · {pct}%
            </div>
          </div>

          {/* Bottom hero copy */}
          <div className="max-w-3xl">
            <h1
              className="font-display mb-5 text-[2.4rem] font-black uppercase leading-[0.95] tracking-[0.01em] text-white sm:text-6xl lg:text-7xl"
              style={{ textShadow: "0 8px 40px rgba(0,0,0,0.8)" }}
            >
              <span className="block text-white/95">Fuel Performance.</span>
              <span className="block text-gold-gradient">Accelerate Recovery.</span>
            </h1>
            <p className="mb-8 max-w-xl text-sm font-light leading-relaxed text-white/75 sm:text-base">
              Premium whey protein engineered for muscle growth, recovery, and
              elite athletic performance.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener"
                className="btn-gold inline-flex items-center justify-center gap-2 text-xs"
              >
                <Send className="h-4 w-4" /> Shop Whey Protein
              </a>
              <Link
                to="/products"
                className="btn-ghost-gold inline-flex items-center justify-center gap-2 text-xs"
              >
                Explore Products <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll cue */}
        <div className="pointer-events-none absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-[10px] text-white/50 heading-track">
          Scroll to reveal
        </div>
      </div>
    </section>
  );
}