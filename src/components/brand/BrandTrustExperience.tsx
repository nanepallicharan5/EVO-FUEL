import { useEffect, useRef } from "react";
import { ShieldCheck, FlaskConical, Sparkles, Activity, HeartPulse, Flame, Trophy, Zap } from "lucide-react";
import standardVideo from "@/assets/evofuel-standard.mp4.asset.json";
import scienceVideo from "@/assets/evofuel-science.mp4.asset.json";
import { Reveal } from "@/components/motion/Reveal";

function useAutoplayInView(ref: React.RefObject<HTMLVideoElement | null>) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.muted = true;
    el.playsInline = true;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) el.play().catch(() => {});
          else el.pause();
        });
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref]);
}

function seeded(i: number, salt: number) {
  const x = Math.sin(i * 9301 + salt * 49297) * 233280;
  return x - Math.floor(x);
}

function LuxuryVideo({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useAutoplayInView(ref);
  return (
    <div className="relative group">
      {/* gold reflection halo */}
      <div className="pointer-events-none absolute -inset-6 rounded-[20px] bg-[radial-gradient(ellipse_at_30%_20%,rgba(229,169,59,0.25),transparent_60%),radial-gradient(ellipse_at_80%_90%,rgba(229,169,59,0.18),transparent_55%)] blur-2xl opacity-70" />
      <div className="relative rounded-2xl gold-border overflow-hidden bg-black shadow-[0_40px_120px_-20px_rgba(0,0,0,0.9),0_0_60px_-10px_rgba(229,169,59,0.25)]">
        {/* top gold hairline */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/70 to-transparent z-10" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent z-10" />
        <video
          ref={ref}
          src={src}
          muted
          playsInline
          loop
          preload="metadata"
          className="block w-full h-auto aspect-video object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.02]"
        />
        {/* cinematic vignette over video */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(0,0,0,0.55)_100%)]" />
        {/* sheen */}
        <div className="pointer-events-none absolute -inset-y-10 -left-1/3 w-1/3 rotate-12 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 group-hover:translate-x-[300%] transition-all duration-[1400ms] ease-out" />
        {/* corner marks */}
        {[
          "top-3 left-3 border-l border-t",
          "top-3 right-3 border-r border-t",
          "bottom-3 left-3 border-l border-b",
          "bottom-3 right-3 border-r border-b",
        ].map((c) => (
          <span key={c} className={`pointer-events-none absolute h-4 w-4 border-gold/60 ${c}`} />
        ))}
      </div>
    </div>
  );
}

function Particles({ count = 14, salt = 0 }: { count?: number; salt?: number }) {
  const items = Array.from({ length: count }, (_, i) => ({
    left: seeded(i + salt, 1) * 100,
    top: seeded(i + salt, 2) * 100,
    size: 1 + Math.floor(seeded(i + salt, 3) * 3),
    dur: 7 + seeded(i + salt, 4) * 6,
    delay: seeded(i + salt, 5) * 6,
  }));
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {items.map((p, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-gold/60"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            boxShadow: "0 0 8px rgba(229,169,59,0.65)",
            animation: `float ${p.dur}s ease-in-out ${p.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

const STANDARD_STATS = [
  { icon: ShieldCheck, k: "100%", v: "Quality Focus" },
  { icon: Sparkles,    k: "Premium", v: "Ingredients" },
  { icon: Activity,    k: "Performance", v: "Driven" },
  { icon: FlaskConical,k: "Scientifically", v: "Formulated" },
];

const SCIENCE_PILLARS = [
  { icon: HeartPulse, t: "Recovery",    d: "Restore tissue and replenish glycogen between sessions." },
  { icon: Flame,      t: "Strength",    d: "Phosphocreatine saturation for explosive force output." },
  { icon: Trophy,     t: "Performance", d: "Engineered substrates for sustained elite output." },
  { icon: Zap,        t: "Endurance",   d: "Buffer fatigue. Outlast the moment that defines you." },
];

export function BrandTrustExperience() {
  return (
    <div className="relative bg-[#050505]">
      {/* SECTION 1 — THE EVOFUEL STANDARD */}
      <section className="relative overflow-hidden py-24 md:py-32 lg:py-40">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_10%,rgba(229,169,59,0.10),transparent_55%),radial-gradient(ellipse_at_90%_90%,rgba(229,169,59,0.06),transparent_55%)]" />
        <Particles count={16} salt={0} />
        <div className="relative mx-auto max-w-[1440px] px-5 lg:px-12">
          <div className="mb-12 flex items-center gap-3 text-[10px] text-gold heading-track">
            <span className="h-px w-10 bg-gold/60" />
            The EvoFuel Standard
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <Reveal className="lg:col-span-8" y={32}>
              <LuxuryVideo src={standardVideo.url} />
            </Reveal>
            <Reveal className="lg:col-span-4" delay={120} y={32}>
              <h2 className="font-display text-4xl md:text-5xl font-black uppercase leading-[0.95] tracking-[0.01em] text-white mb-6">
                <span className="block">Built For Those</span>
                <span className="block text-gold-gradient">Who Demand More.</span>
              </h2>
              <p className="text-white/70 text-sm md:text-base leading-relaxed font-light mb-5">
                EvoFuel is engineered for athletes who refuse compromise. Every formula
                is built from clinically validated ingredients, sourced transparently,
                and refined to a single uncompromising standard — performance you can feel,
                quality you can verify.
              </p>
              <p className="text-white/55 text-sm leading-relaxed font-light mb-10">
                No proprietary blends. No fillers. No noise. Just precision nutrition
                designed to elevate human potential — backed by science, executed with craft.
              </p>

              <div className="grid grid-cols-2 gap-3">
                {STANDARD_STATS.map(({ icon: Icon, k, v }) => (
                  <div
                    key={v}
                    className="glass-panel rounded-sm p-4 transition-all duration-500 hover:border-gold/40 group"
                  >
                    <Icon className="h-4 w-4 text-gold mb-3 transition-transform duration-500 group-hover:scale-110" />
                    <div className="text-white text-sm font-semibold heading-track">{k}</div>
                    <div className="text-white/55 text-[10px] heading-track mt-1">{v}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* divider */}
      <div className="relative mx-auto max-w-[1440px] px-5 lg:px-12">
        <div className="h-px bg-gradient-to-r from-transparent via-gold/30 to-transparent" />
      </div>

      {/* SECTION 2 — THE SCIENCE OF EVOLUTION */}
      <section className="relative overflow-hidden py-24 md:py-32 lg:py-40">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_10%,rgba(229,169,59,0.10),transparent_55%),radial-gradient(ellipse_at_10%_90%,rgba(229,169,59,0.06),transparent_55%)]" />
        <Particles count={16} salt={9} />
        <div className="relative mx-auto max-w-[1440px] px-5 lg:px-12">
          <div className="mb-12 flex items-center justify-end gap-3 text-[10px] text-gold heading-track">
            The Science of Evolution
            <span className="h-px w-10 bg-gold/60" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <Reveal className="lg:col-span-4 lg:order-1 order-2" y={32}>
              <h2 className="font-display text-4xl md:text-5xl font-black uppercase leading-[0.95] tracking-[0.01em] text-white mb-6">
                <span className="block">Every Formula</span>
                <span className="block text-gold-gradient">Has A Purpose.</span>
              </h2>
              <p className="text-white/70 text-sm md:text-base leading-relaxed font-light mb-5">
                EvoFuel formulations are designed around four pillars of human performance.
                Each substrate is selected for its measurable contribution to recovery,
                strength, output, and endurance — engineered to compound over time into
                results you can see, feel, and measure.
              </p>
              <p className="text-white/55 text-sm leading-relaxed font-light mb-10">
                Consistency is the discipline. Progress is the product. Evolution is the promise.
              </p>

              <div className="grid grid-cols-2 gap-3">
                {SCIENCE_PILLARS.map(({ icon: Icon, t, d }) => (
                  <div
                    key={t}
                    className="glass-panel rounded-sm p-4 transition-all duration-500 hover:border-gold/40 group"
                  >
                    <Icon className="h-4 w-4 text-gold mb-3 transition-transform duration-500 group-hover:scale-110" />
                    <div className="text-white text-xs font-semibold heading-track mb-1">{t}</div>
                    <div className="text-white/55 text-[10px] leading-relaxed">{d}</div>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal className="lg:col-span-8 lg:order-2 order-1" delay={120} y={32}>
              <LuxuryVideo src={scienceVideo.url} />
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}