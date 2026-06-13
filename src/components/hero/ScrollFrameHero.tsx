import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Send, Sparkles } from "lucide-react";
import { TELEGRAM_URL } from "@/lib/telegram";

const FRAME_BASE =
  "https://hyosyxuqwyvryxmuyobi.supabase.co/storage/v1/object/public/frames";
const FRAME_COUNT = 184;
const FRAME_SUFFIX = "_delay-0.043s.webp";

function frameUrl(i: number) {
  return `${FRAME_BASE}/frame_${String(i).padStart(3, "0")}${FRAME_SUFFIX}`;
}

export function ScrollFrameHero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<(HTMLImageElement | null)[]>(
    Array(FRAME_COUNT).fill(null),
  );
  const currentFrame = useRef(0);
  const rafRef = useRef<number | null>(null);
  const [loaded, setLoaded] = useState(0);
  const [ready, setReady] = useState(false);

  // Preload frames in batches: first 24 eagerly, rest progressively
  useEffect(() => {
    let cancelled = false;
    const load = (i: number) =>
      new Promise<void>((res) => {
        if (framesRef.current[i]) return res();
        const img = new Image();
        img.decoding = "async";
        img.loading = "eager";
        img.src = frameUrl(i);
        img.onload = () => {
          framesRef.current[i] = img;
          if (!cancelled) setLoaded((n) => n + 1);
          res();
        };
        img.onerror = () => res();
      });

    (async () => {
      // Critical first frames for instant first paint
      const initial = 24;
      await Promise.all(
        Array.from({ length: Math.min(initial, FRAME_COUNT) }, (_, i) => load(i)),
      );
      if (cancelled) return;
      setReady(true);
      draw();
      // Background load the rest in small concurrent chunks
      const concurrency = 6;
      let next = initial;
      const workers = Array.from({ length: concurrency }, async () => {
        while (!cancelled && next < FRAME_COUNT) {
          const i = next++;
          await load(i);
        }
      });
      await Promise.all(workers);
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Resize canvas to its CSS size at device pixel ratio
  const sizeCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const { clientWidth, clientHeight } = canvas;
    canvas.width = Math.floor(clientWidth * dpr);
    canvas.height = Math.floor(clientHeight * dpr);
  };

  const draw = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    // Pick nearest loaded frame to currentFrame
    let idx = Math.round(currentFrame.current);
    if (!framesRef.current[idx]) {
      let back = idx;
      while (back >= 0 && !framesRef.current[back]) back--;
      let fwd = idx;
      while (fwd < FRAME_COUNT && !framesRef.current[fwd]) fwd++;
      idx =
        back >= 0 && (fwd >= FRAME_COUNT || idx - back <= fwd - idx)
          ? back
          : fwd;
    }
    const img = framesRef.current[idx];
    if (!img) return;
    const cw = canvas.width;
    const ch = canvas.height;
    ctx.clearRect(0, 0, cw, ch);
    // cover fit
    const ir = img.width / img.height;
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
    ctx.drawImage(img, dx, dy, dw, dh);
  };

  // Scroll → frame
  useEffect(() => {
    sizeCanvas();
    draw();
    const onScroll = () => {
      const sec = sectionRef.current;
      if (!sec) return;
      const rect = sec.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = sec.offsetHeight - vh;
      const scrolled = Math.min(Math.max(-rect.top, 0), total);
      const p = total > 0 ? scrolled / total : 0;
      const target = p * (FRAME_COUNT - 1);
      // Smooth interpolation toward target
      const animate = () => {
        const cur = currentFrame.current;
        const diff = target - cur;
        if (Math.abs(diff) < 0.05) {
          currentFrame.current = target;
          draw();
          rafRef.current = null;
          return;
        }
        currentFrame.current = cur + diff * 0.18;
        draw();
        rafRef.current = requestAnimationFrame(animate);
      };
      if (rafRef.current == null) rafRef.current = requestAnimationFrame(animate);
    };
    const onResize = () => {
      sizeCanvas();
      draw();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  const pct = Math.round((loaded / FRAME_COUNT) * 100);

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

        {/* Floating particles */}
        <div className="pointer-events-none absolute inset-0">
          {Array.from({ length: 22 }).map((_, i) => (
            <span
              key={i}
              className="absolute rounded-full bg-gold/70"
              style={{
                left: `${(i * 37) % 100}%`,
                top: `${(i * 53) % 100}%`,
                width: `${1 + (i % 3)}px`,
                height: `${1 + (i % 3)}px`,
                boxShadow: "0 0 8px rgba(229,169,59,0.7)",
                animation: `float ${6 + (i % 5)}s ease-in-out ${(i % 6) * 0.7}s infinite`,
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