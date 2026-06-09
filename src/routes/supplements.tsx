import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { products } from "@/data/products";

export const Route = createFileRoute("/supplements")({
  head: () => ({
    meta: [
      { title: "Supplement Guide — EvoFuel" },
      { name: "description", content: "Find your optimal stack with the EvoFuel intelligent supplement recommendation engine." },
    ],
  }),
  component: SupplementsPage,
});

const QUESTIONS = [
  {
    q: "What is your primary training barrier?",
    options: [
      { label: "Pre-workout energy drop", picks: ["evoignite-pre-workout"] },
      { label: "Mid-workout fatigue", picks: ["evointra-bcaa-5000", "evoignite-pre-workout"] },
      { label: "Slow recovery between sessions", picks: ["evopure-whey-isolate", "evointra-bcaa-5000"] },
      { label: "Plateaued strength output", picks: ["evocharge-creatine", "evoseries-performance-stack"] },
    ],
  },
  {
    q: "What is your daily training volume?",
    options: [
      { label: "3-4 sessions/week", picks: ["evopure-whey-isolate"] },
      { label: "5-6 sessions/week", picks: ["evopure-whey-isolate", "evocharge-creatine"] },
      { label: "Twice-daily / elite", picks: ["evoseries-performance-stack", "evointra-bcaa-5000"] },
    ],
  },
];

function SupplementsPage() {
  const [step, setStep] = useState(0);
  const [picks, setPicks] = useState<string[]>([]);
  const done = step >= QUESTIONS.length;

  const finalPicks = Array.from(new Set(picks));
  const recommended = products.filter((p) => finalPicks.includes(p.slug));

  function choose(slugs: string[]) {
    setPicks((prev) => [...prev, ...slugs]);
    setStep((s) => s + 1);
  }

  function reset() { setStep(0); setPicks([]); }

  return (
    <PageShell>
      <section className="mx-auto max-w-4xl px-5 py-16">
        <div className="text-center mb-12">
          <div className="heading-track text-xs text-gold mb-3">Recommendation Engine</div>
          <h1 className="heading-track text-4xl sm:text-6xl mb-4">Find Your Stack.</h1>
        </div>

        {!done ? (
          <div className="glass-panel rounded-sm p-10">
            <div className="text-[10px] heading-track text-gold mb-3">Step {step + 1} / {QUESTIONS.length}</div>
            <h2 className="heading-track text-2xl mb-8">{QUESTIONS[step].q}</h2>
            <div className="space-y-3">
              {QUESTIONS[step].options.map((o) => (
                <button key={o.label} onClick={() => choose(o.picks)} className="w-full text-left p-5 glass-panel rounded-sm hover:border-gold/50 transition-all flex items-center justify-between group">
                  <span className="text-sm">{o.label}</span>
                  <ArrowRight className="w-4 h-4 text-gold opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div>
            <div className="text-center mb-10">
              <div className="heading-track text-xs text-gold mb-3">Your Engineered Stack</div>
              <h2 className="heading-track text-3xl">{recommended.length} Recommended Formulations</h2>
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              {recommended.map((p) => (
                <Link key={p.slug} to="/products/$slug" params={{ slug: p.slug }} className="product-card p-6">
                  <img src={p.hero} alt={p.name} className="aspect-square object-cover w-full rounded-sm mb-4" />
                  <div className="heading-track text-base">{p.name}</div>
                  <div className="text-xs text-muted-foreground mt-1 mb-3">{p.tagline}</div>
                  <p className="text-xs text-muted-foreground">{p.description}</p>
                </Link>
              ))}
            </div>
            <div className="text-center mt-10">
              <button onClick={reset} className="btn-ghost-gold text-xs">Restart Assessment</button>
            </div>
          </div>
        )}
      </section>
    </PageShell>
  );
}