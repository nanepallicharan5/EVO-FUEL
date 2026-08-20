import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight, Send, ShieldCheck, FlaskConical, Microscope, BadgeCheck,
  Beaker, Atom, Droplet, Zap, Trophy, Star, MessageCircle, Phone,
  Instagram, Youtube, Facebook, CircleDot, Sparkles, Activity, Flame,
  HeartPulse, Truck, Headphones, Target, CheckCircle2, Crown,
} from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { ScrollFrameHero } from "@/components/hero/ScrollFrameHero";
import { BrandTrustExperience } from "@/components/brand/BrandTrustExperience";
import { Reveal } from "@/components/motion/Reveal";
import whey from "@/assets/evofuel-whey.png.asset.json";
import creatine from "@/assets/evofuel-creatine.png.asset.json";
import stage from "@/assets/evofuel-stage.png.asset.json";
import bcaa from "@/assets/evofuel-bcaa.png.asset.json";
import preworkout from "@/assets/evofuel-preworkout.png.asset.json";
import heroVideo from "@/assets/evofuel-hero.mp4.asset.json";
import { TELEGRAM_URL } from "@/lib/telegram";
import { Logo } from "@/components/brand/Logo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "EvoFuel Nutrition — Fuel The Evolution" },
      { name: "description", content: "Ultra-premium sports nutrition. Open-label sourcing. Direct-to-athlete via Telegram." },
      { property: "og:title", content: "EvoFuel Nutrition — Fuel The Evolution" },
      { property: "og:description", content: "Clinical sourcing. Zero gastric bloat. Engineered for athletes who refuse compromise." },
    ],
  }),
  component: Index,
});

const HERO_PRODUCTS = [
  { id: "whey", name: "Whey Protein", chamber: "Temple of Growth", icon: Beaker, status: "In Stock", tone: "ok" as const },
  { id: "creatine", name: "Creatine", chamber: "Fortress of Strength", icon: Atom, status: "In Stock", tone: "ok" as const },
  { id: "bcaa", name: "BCAA", chamber: "Recovery Sanctuary", icon: Droplet, status: "Low Stock", tone: "warn" as const },
  { id: "pre", name: "Pre-Workout", chamber: "Energy Reactor", icon: Zap, status: "In Stock", tone: "ok" as const },
  { id: "perf", name: "Performance Series", chamber: "Evolution Chamber", icon: Trophy, status: "Coming Soon", tone: "coming" as const },
];

const PRODUCT_SECTIONS = [
  {
    id: "whey", eyebrow: "01 · Temple of Growth", title: "Whey Protein",
    subtitle: "Double Rich Chocolate · 5LB",
    image: whey.url, status: "In Stock", tone: "ok" as const,
    benefits: [
      { k: "24g", v: "Cross-Flow Isolate" },
      { k: "5.5g", v: "Naturally Occurring BCAAs" },
      { k: "4g", v: "Glutamine Complex" },
      { k: "68", v: "Clinical Servings" },
    ],
    copy: "A pharmaceutical-grade isolate engineered for mTOR ignition. Cold-water dispersion. Zero thickeners. Zero gastric noise.",
  },
  {
    id: "creatine", eyebrow: "02 · Fortress of Strength", title: "Creatine Monohydrate",
    subtitle: "Unflavored · 500g · Creapure®",
    image: creatine.url, status: "In Stock", tone: "ok" as const,
    benefits: [
      { k: "5g", v: "Per Clinical Dose" },
      { k: "99.9%", v: "Verified Purity" },
      { k: "200", v: "Micronized Mesh" },
      { k: "+12%", v: "Strength Output" },
    ],
    copy: "Phosphocreatine saturation engineered for explosive ATP regeneration. The most studied ergogenic substrate in human performance.",
  },
  {
    id: "bcaa", eyebrow: "03 · Recovery Sanctuary", title: "BCAA 5000",
    subtitle: "Blue Raspberry · 2:1:1 Ratio",
    image: bcaa.url, status: "Low Stock", tone: "warn" as const,
    benefits: [
      { k: "5g", v: "Instantized BCAAs" },
      { k: "2:1:1", v: "Clinical Ratio" },
      { k: "0mg", v: "Caffeine" },
      { k: "320mg", v: "Electrolyte Bed" },
    ],
    copy: "Plasma-saturating amino acids that outcompete tryptophan transport, suppressing fatigue and preserving lean tissue mid-session.",
  },
  {
    id: "pre", eyebrow: "04 · Energy Reactor", title: "Pre-Workout",
    subtitle: "Deep Crimson · Surgical Stimulation",
    image: preworkout.url, status: "In Stock", tone: "ok" as const,
    benefits: [
      { k: "6g", v: "L-Citrulline Malate" },
      { k: "3.2g", v: "Beta-Alanine" },
      { k: "350mg", v: "Caffeine Matrix" },
      { k: "1.5g", v: "L-Tyrosine" },
    ],
    copy: "Vascular expansion, CNS priming, lactic-threshold delay — fully disclosed milligram dosing. No proprietary smokescreens.",
  },
  {
    id: "perf", eyebrow: "05 · Evolution Chamber", title: "Performance Series",
    subtitle: "All-In-One Unified Formula",
    image: stage.url, status: "Coming Soon", tone: "coming" as const,
    benefits: [
      { k: "Elite", v: "Focus Architecture" },
      { k: "Peak", v: "Strength Substrate" },
      { k: "Max", v: "Endurance Reserve" },
      { k: "8K", v: "Vascular Output" },
    ],
    copy: "The unified flagship — pump, power, focus and recovery converged into a single tier reserved for committed athletes.",
  },
];

const REASONS = [
  { ic: Crown, t: "Premium Quality", d: "Pharmaceutical-grade raw materials sourced from globally certified facilities." },
  { ic: FlaskConical, t: "Scientific Formulation", d: "Every milligram dosed against published clinical literature — never proprietary blends." },
  { ic: ShieldCheck, t: "Trusted Ingredients", d: "Independent third-party batch verification on heavy metals, banned substances, and purity." },
  { ic: Truck, t: "Fast Delivery", d: "Sealed, dated, tamper-evident logistics direct from our verified concierge channel." },
  { ic: Headphones, t: "Customer Support", d: "White-glove athlete support, available across Telegram and WhatsApp around the clock." },
  { ic: Target, t: "Performance Driven", d: "Formulated by competitive coaches — engineered for athletes who refuse compromise." },
];

const GOALS = [
  { id: "build", label: "Muscle Building", kcal: 3200, p: 220, c: 380, f: 90 },
  { id: "gain", label: "Weight Gain", kcal: 3600, p: 200, c: 460, f: 100 },
  { id: "cut", label: "Fat Loss", kcal: 2100, p: 210, c: 180, f: 70 },
  { id: "maint", label: "Maintenance", kcal: 2700, p: 170, c: 300, f: 85 },
] as const;

const TESTIMONIALS = [
  { n: "Marcus A.", r: "National Powerlifter", q: "The Whey Protein hits different. Zero bloat, clean macros, and recovery between sessions has been transformative.", avatar: "https://i.pravatar.cc/120?img=12" },
  { n: "Sienna K.", r: "Olympia Bikini Athlete", q: "EvoFuel's transparency is unmatched. Their open-label dosing is exactly what serious athletes have asked for.", avatar: "https://i.pravatar.cc/120?img=47" },
  { n: "Daniel V.", r: "Strength Coach, IFBB", q: "I've put my entire roster on the Performance Series stack. The results speak louder than any marketing copy.", avatar: "https://i.pravatar.cc/120?img=33" },
];

function statusDot(tone: "ok" | "warn" | "coming") {
  if (tone === "ok") return "bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.7)]";
  if (tone === "warn") return "bg-gold shadow-[0_0_10px_rgba(229,169,59,0.8)]";
  return "bg-rose-400 shadow-[0_0_10px_rgba(244,114,114,0.7)]";
}

function Index() {
  // Diet planner state
  const [goal, setGoal] = useState<(typeof GOALS)[number]["id"]>("build");
  const selected = GOALS.find((g) => g.id === goal)!;

  // Tracker (animated demo progress)
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setProgress(1), 250);
    return () => clearTimeout(t);
  }, [goal]);

  // Floating particles (lightweight)
  const particles = useRef(Array.from({ length: 28 }).map((_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    s: Math.random() * 2 + 1,
    d: Math.random() * 8 + 6,
    delay: Math.random() * 6,
  })));

  const trackerRows = [
    { label: "Calories", value: Math.round(selected.kcal * 0.62), goal: selected.kcal, unit: "kcal", icon: Flame },
    { label: "Protein", value: Math.round(selected.p * 0.78), goal: selected.p, unit: "g", icon: Activity },
    { label: "Carbs", value: Math.round(selected.c * 0.55), goal: selected.c, unit: "g", icon: Sparkles },
    { label: "Fats", value: Math.round(selected.f * 0.7), goal: selected.f, unit: "g", icon: HeartPulse },
    { label: "Water", value: 2.4, goal: 3.5, unit: "L", icon: Droplet },
  ];

  return (
    <PageShell>
      {/* ============ SCROLL-CONTROLLED CINEMATIC HERO ============ */}
      <div className="-mt-24">
        <ScrollFrameHero />
      </div>
      {/* ============ BRAND TRUST EXPERIENCE ============ */}
      <BrandTrustExperience />
      {/* legacy hero (hidden) */}
      <section className="hidden">
        {/* Backdrop layers */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(229,169,59,0.18),transparent_55%),radial-gradient(ellipse_at_10%_90%,rgba(0,0,0,0.95),transparent_60%)]" />
        <div className="absolute -left-40 top-10 w-[55%] h-[120%] opacity-30 -rotate-6 blur-3xl bg-[linear-gradient(180deg,transparent,rgba(212,175,55,0.22),transparent)]" />
        <div className="absolute -right-40 -bottom-20 w-[50%] h-[100%] opacity-25 rotate-12 blur-3xl bg-[linear-gradient(180deg,transparent,rgba(229,169,59,0.2),transparent)]" />
        {/* Floating particles */}
        <div className="absolute inset-0 pointer-events-none">
          {particles.current.map((p) => (
            <span key={p.id}
              className="absolute rounded-full bg-gold/70"
              style={{
                left: `${p.x}%`, top: `${p.y}%`,
                width: `${p.s}px`, height: `${p.s}px`,
                animation: `float ${p.d}s ease-in-out ${p.delay}s infinite`,
                boxShadow: "0 0 8px rgba(229,169,59,0.7)",
              }}
            />
          ))}
        </div>

        <div className="relative mx-auto max-w-[1440px] px-5 lg:px-10 py-12 lg:py-20 grid lg:grid-cols-[1fr_2.2fr_1.1fr] gap-8 items-center min-h-[80vh]">
          {/* LEFT */}
          <div className="relative z-10">
            <Logo className="h-12 w-12 mb-8" />
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm gold-border text-[10px] heading-track text-gold mb-7 bg-black/40 backdrop-blur-sm">
              <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
              The Rolls-Royce of Sports Nutrition
            </div>
            <h1 className="font-display font-black uppercase text-white text-[2.6rem] sm:text-6xl leading-[0.95] tracking-[0.01em] mb-6">
              <span className="block" style={{ fontFamily: '"Cormorant Garamond", "Playfair Display", serif', fontStyle: "italic", fontWeight: 500 }}>Fuel</span>
              <span className="block text-gold-gradient">The Evolution.</span>
            </h1>
            <p className="text-sm sm:text-base text-white/65 max-w-md mb-8 leading-relaxed font-light">
              An ultra-premium, clinically engineered sports nutrition ecosystem — built for athletes who measure progress in milligrams, not marketing.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a href={TELEGRAM_URL} target="_blank" rel="noopener" className="btn-gold inline-flex items-center justify-center gap-2 text-xs">
                <Send className="w-4 h-4" /> Order Now
              </a>
              <Link to="/products" className="btn-ghost-gold inline-flex items-center justify-center gap-2 text-xs">
                Explore Products <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* CENTER VIDEO */}
          <div className="relative">
            <div className="absolute -inset-8 rounded-3xl bg-[radial-gradient(ellipse_at_center,rgba(229,169,59,0.35),transparent_70%)] blur-3xl" />
            <div className="relative rounded-2xl overflow-hidden gold-border bg-black aspect-[16/10] shadow-[0_40px_120px_rgba(0,0,0,0.8),0_0_60px_rgba(229,169,59,0.18)]">
              <video autoPlay muted loop playsInline className="w-full h-full object-cover" src={heroVideo.url} />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7 flex items-end justify-between">
                <div>
                  <div className="text-[10px] heading-track text-gold mb-1">EvoFuel · Cinematic Reel</div>
                  <div className="font-display font-bold text-white text-lg sm:text-2xl">Engineered. Tested. Trusted.</div>
                </div>
                <div className="hidden sm:flex items-center gap-2 text-[10px] heading-track text-white/70 px-3 py-1.5 rounded-full bg-black/50 backdrop-blur-sm border border-white/10">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" /> LIVE
                </div>
              </div>
              {/* reflection */}
              <div className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-white/10 to-transparent pointer-events-none" />
            </div>
          </div>

          {/* RIGHT — floating product nav */}
          <aside className="relative z-10">
            <div className="glass-panel rounded-xl p-4 lg:p-5 lg:sticky lg:top-28">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-gold/15">
                <div className="text-[10px] heading-track text-gold">Collection · 2026</div>
                <Crown className="w-3.5 h-3.5 text-gold-bright" />
              </div>
              <div className="space-y-2">
                {HERO_PRODUCTS.map((p) => (
                  <a
                    key={p.id}
                    href={`#${p.id}`}
                    className="group flex items-center gap-3 p-3 rounded-lg border border-transparent hover:border-gold/30 hover:bg-gold/5 transition-all duration-300"
                  >
                    <div className="w-9 h-9 rounded-md grid place-items-center bg-gradient-to-br from-[#1a1a1a] to-black border border-gold/20 group-hover:border-gold/60 transition-colors shrink-0">
                      <p.icon className="w-4 h-4 text-gold-bright" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-semibold text-white truncate">{p.name}</div>
                      <div className="text-[10px] text-white/40 truncate">{p.chamber}</div>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className={`w-2 h-2 rounded-full ${statusDot(p.tone)}`} />
                      <span className="text-[9px] heading-track text-white/60 hidden lg:inline">{p.status}</span>
                    </div>
                  </a>
                ))}
              </div>
              <a href={TELEGRAM_URL} target="_blank" rel="noopener" className="mt-5 btn-gold w-full inline-flex items-center justify-center gap-2 text-[10px]">
                <Send className="w-3.5 h-3.5" /> Order Concierge
              </a>
            </div>
          </aside>
        </div>

        <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-b from-transparent to-velvet pointer-events-none" />
      </section>

      {/* ============ PRODUCT SECTIONS ============ */}
      {PRODUCT_SECTIONS.map((p, i) => (
        <section
          key={p.id} id={p.id}
          className="relative min-h-screen flex items-center overflow-hidden py-24 lg:py-32 border-t border-gold/10"
        >
          {/* particles */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_60%_50%,rgba(229,169,59,0.15),transparent_60%)]" />
            {Array.from({ length: 16 }).map((_, k) => (
              <span key={k} className="absolute w-1 h-1 rounded-full bg-gold/60"
                style={{
                  left: `${(k * 53) % 100}%`, top: `${(k * 37) % 100}%`,
                  animation: `float ${6 + (k % 5)}s ease-in-out ${k * 0.3}s infinite`,
                  boxShadow: "0 0 6px rgba(229,169,59,0.7)",
                }} />
            ))}
          </div>

          <div className={`relative mx-auto max-w-7xl px-5 lg:px-10 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
            <Reveal y={32}>
              <div className="text-[10px] heading-track text-gold mb-4">{p.eyebrow}</div>
              <h2 className="text-4xl sm:text-6xl font-display font-black uppercase leading-[0.95] mb-3 text-white">
                {p.title}
              </h2>
              <div className="text-sm heading-track text-gold-bright mb-6">{p.subtitle}</div>
              <p className="text-base text-white/65 leading-relaxed max-w-lg mb-8 font-light">{p.copy}</p>
              <div className="grid grid-cols-2 gap-3 max-w-lg mb-8">
                {p.benefits.map((b) => (
                  <div key={b.v} className="glass-panel rounded-md p-4">
                    <div className="heading-track text-2xl text-gold-bright">{b.k}</div>
                    <div className="text-[10px] uppercase tracking-widest text-white/50 mt-1">{b.v}</div>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <a href={TELEGRAM_URL} target="_blank" rel="noopener" className="btn-gold inline-flex items-center gap-2 text-xs">
                  <Send className="w-4 h-4" /> Order Now
                </a>
                <div className="inline-flex items-center gap-2 px-3 py-2 rounded-sm border border-gold/20 bg-black/40">
                  <span className={`w-2 h-2 rounded-full ${statusDot(p.tone)}`} />
                  <span className="text-[10px] heading-track text-white/70">{p.status}</span>
                </div>
              </div>
            </Reveal>

            <Reveal className="relative" delay={120} y={40}>
              <div className="absolute inset-0 rounded-full blur-3xl bg-[radial-gradient(circle,rgba(229,169,59,0.4),transparent_65%)]" />
              <img src={p.image} alt={p.title}
                className="relative w-full max-w-[560px] mx-auto object-contain drop-shadow-[0_50px_80px_rgba(0,0,0,0.7)]" />
            </Reveal>
          </div>
        </section>
      ))}

      {/* ============ WHY EVOFUEL ============ */}
      <section className="py-28 bg-obsidian/40 border-y border-gold/10">
        <div className="mx-auto max-w-7xl px-5">
          <Reveal className="text-center mb-14">
            <div className="heading-track text-xs text-gold mb-3">The Standard</div>
            <h2 className="text-3xl sm:text-5xl font-display font-black uppercase text-white">Why Choose <span className="text-gold-gradient">EvoFuel</span></h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {REASONS.map((r, ri) => (
              <Reveal key={r.t} delay={ri * 80} className="glass-panel rounded-md p-7 group hover:border-gold/40">
                <div className="w-12 h-12 rounded-md grid place-items-center bg-gradient-to-br from-gold/20 to-transparent border border-gold/30 mb-5 group-hover:scale-105 transition-transform">
                  <r.ic className="w-5 h-5 text-gold-bright" />
                </div>
                <div className="heading-track text-sm text-gold mb-2">{r.t}</div>
                <p className="text-sm text-white/60 leading-relaxed">{r.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ DIET PLANNER + TRACKER ============ */}
      <section className="py-28 mx-auto max-w-7xl px-5">
        <Reveal className="text-center mb-14">
          <div className="heading-track text-xs text-gold mb-3">Performance Dashboard</div>
          <h2 className="text-3xl sm:text-5xl font-display font-black uppercase text-white">
            Plan. <span className="text-gold-gradient">Track. Transform.</span>
          </h2>
        </Reveal>

        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-6">
          {/* PLANNER */}
          <Reveal className="glass-panel rounded-xl p-7">
            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="text-[10px] heading-track text-gold mb-1">Diet Planner</div>
                <div className="font-display font-bold text-white text-xl">Select Your Outcome</div>
              </div>
              <Target className="w-5 h-5 text-gold-bright" />
            </div>
            <div className="grid grid-cols-2 gap-3 mb-6">
              {GOALS.map((g) => (
                <button key={g.id} onClick={() => setGoal(g.id)}
                  className={`p-4 rounded-md text-left transition-all duration-300 border ${
                    goal === g.id
                      ? "bg-gradient-to-br from-gold/20 to-transparent border-gold/60 shadow-[0_0_30px_rgba(229,169,59,0.2)]"
                      : "bg-black/40 border-white/5 hover:border-gold/30"
                  }`}>
                  <div className={`heading-track text-xs mb-1 ${goal === g.id ? "text-gold-bright" : "text-white/80"}`}>{g.label}</div>
                  <div className="text-[10px] text-white/40">{g.kcal} kcal/day</div>
                </button>
              ))}
            </div>
            <div className="pt-5 border-t border-gold/15 grid grid-cols-4 gap-3">
              {[
                { l: "Kcal", v: selected.kcal },
                { l: "Protein", v: `${selected.p}g` },
                { l: "Carbs", v: `${selected.c}g` },
                { l: "Fats", v: `${selected.f}g` },
              ].map((s) => (
                <div key={s.l}>
                  <div className="heading-track text-base text-gold-bright">{s.v}</div>
                  <div className="text-[9px] uppercase tracking-widest text-white/40 mt-1">{s.l}</div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* TRACKER */}
          <Reveal className="glass-panel rounded-xl p-7" delay={120}>
            <div className="flex items-center justify-between mb-6">
              <div>
                <div className="text-[10px] heading-track text-gold mb-1">Live Nutrition Tracker</div>
                <div className="font-display font-bold text-white text-xl">Today's Performance</div>
              </div>
              <Activity className="w-5 h-5 text-gold-bright" />
            </div>
            <div className="space-y-5">
              {trackerRows.map((row) => {
                const pct = Math.min(100, (row.value / row.goal) * 100) * progress;
                return (
                  <div key={row.label}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <row.icon className="w-3.5 h-3.5 text-gold-bright" />
                        <span className="text-xs heading-track text-white/80">{row.label}</span>
                      </div>
                      <div className="text-[11px] font-mono text-white/60">
                        <span className="text-gold-bright">{row.value}</span> / {row.goal} {row.unit}
                      </div>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                      <div className="h-full rounded-full bg-gradient-to-r from-gold to-gold-bright transition-all duration-1000 ease-out"
                        style={{ width: `${pct}%`, boxShadow: "0 0 12px rgba(229,169,59,0.6)" }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ TESTIMONIALS ============ */}
      <section className="py-28 bg-obsidian/40 border-y border-gold/10">
        <div className="mx-auto max-w-7xl px-5">
          <Reveal className="text-center mb-14">
            <div className="heading-track text-xs text-gold mb-3">Verified Athletes</div>
            <h2 className="text-3xl sm:text-5xl font-display font-black uppercase text-white">
              Trusted By <span className="text-gold-gradient">Champions.</span>
            </h2>
          </Reveal>
          <div className="grid md:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t, ti) => (
              <Reveal key={t.n} delay={ti * 100} className="glass-panel rounded-xl p-7 relative">
                <div className="absolute top-5 right-5 flex items-center gap-1 text-[10px] heading-track text-gold-bright">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Verified
                </div>
                <div className="flex items-center gap-3 mb-5">
                  <img src={t.avatar} alt={t.n} className="w-12 h-12 rounded-full border border-gold/40 object-cover" />
                  <div>
                    <div className="text-sm font-semibold text-white">{t.n}</div>
                    <div className="text-[10px] text-white/50">{t.r}</div>
                  </div>
                </div>
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-gold text-gold" />
                  ))}
                </div>
                <p className="text-sm text-white/70 leading-relaxed italic">"{t.q}"</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CONTACT ============ */}
      <section id="contact" className="py-28 mx-auto max-w-7xl px-5">
        <Reveal className="relative overflow-hidden rounded-2xl glass-panel p-10 lg:p-16" y={32}>
          <div className="absolute inset-0 opacity-40" style={{ background: "radial-gradient(ellipse at center, rgba(212,175,55,0.3), transparent 70%)" }} />
          <div className="relative grid lg:grid-cols-2 gap-10 items-center">
            <div>
              <div className="heading-track text-xs text-gold mb-3">The Concierge Channel</div>
              <h2 className="text-3xl sm:text-5xl font-display font-black uppercase text-white mb-5">
                Direct From <span className="text-gold-gradient">The Source.</span>
              </h2>
              <p className="text-white/65 leading-relaxed mb-8 max-w-lg">
                EvoFuel is sold exclusively through our verified Telegram concierge — bypassing counterfeit distribution and guaranteeing every batch arrives sealed, dated and tamper-evident.
              </p>
              <div className="flex flex-wrap gap-3 mb-8">
                <a href={TELEGRAM_URL} target="_blank" rel="noopener" className="btn-gold inline-flex items-center gap-2 text-xs">
                  <Send className="w-4 h-4" /> Order on Telegram
                </a>
                <a href="https://wa.me/" target="_blank" rel="noopener" className="btn-ghost-gold inline-flex items-center gap-2 text-xs">
                  <MessageCircle className="w-4 h-4" /> WhatsApp Support
                </a>
              </div>
              <div className="flex items-center gap-3">
                {[Instagram, Youtube, Facebook].map((Ic, i) => (
                  <a key={i} href="#" className="w-10 h-10 grid place-items-center rounded-full border border-gold/30 text-gold-bright hover:bg-gold/10 hover:border-gold/60 transition-all">
                    <Ic className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              {[
                { ic: Phone, l: "Concierge Line", v: "+1 (888) EVO-FUEL" },
                { ic: Send, l: "Telegram Channel", v: "@evo_nexusbot" },
                { ic: MessageCircle, l: "WhatsApp Support", v: "Available 24/7" },
                { ic: CircleDot, l: "Headquarters", v: "Atelier 07 · Geneva" },
              ].map((c) => (
                <div key={c.l} className="flex items-center gap-4 p-4 rounded-md bg-black/40 border border-white/5">
                  <div className="w-10 h-10 rounded-md grid place-items-center bg-gradient-to-br from-gold/20 to-transparent border border-gold/30">
                    <c.ic className="w-4 h-4 text-gold-bright" />
                  </div>
                  <div>
                    <div className="text-[10px] heading-track text-white/50">{c.l}</div>
                    <div className="text-sm font-semibold text-white">{c.v}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>
    </PageShell>
  );
}
