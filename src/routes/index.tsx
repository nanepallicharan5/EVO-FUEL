import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Send, ShieldCheck, FlaskConical, Microscope, BadgeCheck } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import stage from "@/assets/evofuel-stage.png.asset.json";
import heroVideo from "@/assets/evofuel-hero.mp4.asset.json";
import { products } from "@/data/products";
import { TELEGRAM_URL } from "@/lib/telegram";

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

const TICKER = [
  "BATCH EF-WPI-402 · 91.2% VERIFIED PROTEIN",
  "HEAVY METAL CERTIFICATE · PASSED",
  "BATCH EF-CRT-118 · 99.94% CREATINE PURITY",
  "INDEPENDENT ASSAY · LABDOOR APPROVED",
  "BATCH EF-BCA-077 · 5.02g VERIFIED BCAA",
  "ZERO BANNED SUBSTANCES · WADA COMPLIANT",
];

const GOALS = [
  { id: "build", label: "Build Muscle", desc: "Hypertrophy & lean mass" },
  { id: "strength", label: "Increase Strength", desc: "Maximal force output" },
  { id: "recovery", label: "Improve Recovery", desc: "Inter-session adaptation" },
  { id: "performance", label: "Unlock Performance", desc: "Elite training capacity" },
] as const;

function Index() {
  const [goal, setGoal] = useState<string>("build");
  const filtered = products.filter((p) => p.goals.includes(goal));

  return (
    <PageShell>
      {/* HERO */}
      <section className="relative min-h-[92vh] flex items-center overflow-hidden -mt-24 pt-24">
        <video
          autoPlay muted loop playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-30"
          src={heroVideo.url}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-velvet/40 via-velvet/70 to-velvet" />
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] rounded-full opacity-50 animate-glow"
          style={{ background: "radial-gradient(circle, rgba(212,175,55,0.25) 0%, transparent 60%)" }}
        />
        <div className="relative mx-auto max-w-7xl px-5 grid lg:grid-cols-2 gap-12 items-center py-20">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm gold-border text-[10px] heading-track text-gold mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" /> Open-Label · Independently Assayed
            </div>
            <h1 className="heading-track text-5xl sm:text-6xl lg:text-7xl leading-[0.95] mb-6">
              <span className="block text-foreground">Fuel</span>
              <span className="block text-gold-gradient">The Evolution.</span>
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground max-w-xl mb-10 leading-relaxed">
              Clinical sourcing. Open labels. Zero gastric bloat. Your physical
              transformation, precisely engineered — and delivered direct via Telegram.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href={TELEGRAM_URL} target="_blank" rel="noopener" className="btn-gold inline-flex items-center gap-2 text-xs">
                <Send className="w-4 h-4" /> Secure via Telegram
              </a>
              <Link to="/science" className="btn-ghost-gold inline-flex items-center gap-2 text-xs">
                Explore The Science <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-3 gap-6 mt-14 max-w-md">
              {[
                { v: "91.2%", l: "Verified Protein" },
                { v: "0g", l: "Hidden Fillers" },
                { v: "100%", l: "Open Label" },
              ].map((s) => (
                <div key={s.l}>
                  <div className="heading-track text-2xl text-gold-bright">{s.v}</div>
                  <div className="text-[10px] uppercase tracking-widest text-muted-foreground mt-1">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 blur-3xl bg-gold/20 rounded-full" />
            <img src={stage.url} alt="EvoFuel Whey Protein" className="relative w-full rounded-sm shadow-2xl gold-border" />
          </div>
        </div>
      </section>

      {/* TRANSPARENCY TICKER */}
      <section className="border-y border-gold/15 bg-obsidian/60 py-4 overflow-hidden">
        <div className="flex gap-12 animate-marquee whitespace-nowrap">
          {[...TICKER, ...TICKER].map((t, i) => (
            <span key={i} className="text-[11px] font-mono tracking-widest text-gold/80 flex items-center gap-3">
              <BadgeCheck className="w-3.5 h-3.5 text-gold-bright" /> {t}
            </span>
          ))}
        </div>
      </section>

      {/* GOAL MATRIX */}
      <section className="py-28 mx-auto max-w-7xl px-5">
        <div className="text-center mb-14">
          <div className="heading-track text-xs text-gold mb-3">Goal-Based Navigation</div>
          <h2 className="heading-track text-3xl sm:text-5xl">Engineer Your Outcome.</h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {GOALS.map((g) => (
            <button
              key={g.id}
              onClick={() => setGoal(g.id)}
              className={`p-6 text-left transition-all duration-300 rounded-sm ${
                goal === g.id
                  ? "btn-gold !p-6 !rounded-sm"
                  : "glass-panel hover:border-gold/40"
              }`}
            >
              <div className={`heading-track text-sm mb-2 ${goal === g.id ? "text-obsidian" : "text-gold-bright"}`}>
                {g.label}
              </div>
              <div className={`text-xs ${goal === g.id ? "text-obsidian/70" : "text-muted-foreground"}`}>
                {g.desc}
              </div>
            </button>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
          {filtered.map((p) => (
            <Link
              to="/products/$slug"
              params={{ slug: p.slug }}
              key={p.slug}
              className="product-card p-6 flex flex-col group"
            >
              <div className="aspect-square relative mb-5 overflow-hidden rounded-sm bg-obsidian/60">
                <div className="absolute inset-0 bg-gold/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <img src={p.hero} alt={p.name} className="relative w-full h-full object-cover" />
              </div>
              <div className="text-[10px] heading-track text-gold mb-2">{p.category}</div>
              <div className="heading-track text-base text-foreground mb-1">{p.name}</div>
              <div className="text-xs text-muted-foreground">{p.tagline}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* ANTIDOTE */}
      <section className="py-28 bg-obsidian/40 border-y border-gold/10">
        <div className="mx-auto max-w-7xl px-5">
          <div className="text-center mb-14">
            <div className="heading-track text-xs text-gold mb-3">The Antidote</div>
            <h2 className="heading-track text-3xl sm:text-5xl">Why Choose EvoFuel.</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              {
                ic: FlaskConical,
                bad: "Vague proprietary blends hiding under-dosed compounds.",
                good: "100% open-label milligram disclosure on every active.",
              },
              {
                ic: ShieldCheck,
                bad: "Chemical thickeners, xanthan gums, gastric bloat.",
                good: "Zero-filler fluid mechanics. Pure performance substrate.",
              },
              {
                ic: Microscope,
                bad: "Self-reported lab claims from in-house testing.",
                good: "Independent third-party batch assays — publicly verifiable.",
              },
            ].map((row, i) => (
              <div key={i} className="glass-panel p-7 rounded-sm">
                <row.ic className="w-7 h-7 text-gold-bright mb-5" />
                <div className="pb-5 border-b border-gold/15">
                  <div className="text-[10px] heading-track text-destructive mb-2">Industry Cliché</div>
                  <p className="text-sm text-muted-foreground line-through decoration-destructive/50">{row.bad}</p>
                </div>
                <div className="pt-5">
                  <div className="text-[10px] heading-track text-gold mb-2">EvoFuel Standard</div>
                  <p className="text-sm text-foreground leading-relaxed">{row.good}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TELEGRAM CTA */}
      <section className="py-28 mx-auto max-w-7xl px-5">
        <div className="relative overflow-hidden rounded-sm glass-panel p-12 lg:p-20 text-center">
          <div className="absolute inset-0 opacity-40" style={{ background: "radial-gradient(ellipse at center, rgba(212,175,55,0.3), transparent 70%)" }} />
          <div className="relative">
            <Send className="w-10 h-10 text-gold-bright mx-auto mb-6" />
            <h2 className="heading-track text-3xl sm:text-5xl mb-5">
              Direct From <span className="text-gold-gradient">The Source.</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
              EvoFuel is sold exclusively through our verified Telegram concierge —
              bypassing counterfeit distribution networks and ensuring every batch
              arrives sealed, dated, and tamper-evident.
            </p>
            <a href={TELEGRAM_URL} target="_blank" rel="noopener" className="btn-gold inline-flex items-center gap-2 text-xs">
              <Send className="w-4 h-4" /> Open Telegram Concierge
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
