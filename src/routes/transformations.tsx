import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { PageShell } from "@/components/layout/PageShell";

export const Route = createFileRoute("/transformations")({
  head: () => ({
    meta: [
      { title: "Transformations — EvoFuel" },
      { name: "description", content: "Documented 90-day athlete transformations with raw bio-metric deltas." },
    ],
  }),
  component: TransformationsPage,
});

const CASES = [
  {
    name: "Marcus R.",
    program: "90-Day Hypertrophy Protocol",
    start: { bf: "22.4%", squat: "120kg", dead: "150kg", weight: "82kg" },
    end:   { bf: "13.1%", squat: "175kg", dead: "220kg", weight: "86kg" },
    stack: ["EvoPure Whey Isolate", "EvoCharge Creatine", "EvoIntra BCAA 5000"],
  },
  {
    name: "Elena S.",
    program: "Performance Recomposition",
    start: { bf: "28.7%", squat: "60kg", dead: "80kg", weight: "68kg" },
    end:   { bf: "19.4%", squat: "105kg", dead: "140kg", weight: "63kg" },
    stack: ["EvoIgnite Pre-Workout", "EvoPure Whey Isolate", "EvoIntra BCAA 5000"],
  },
];

function TransformationsPage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="text-center mb-12">
          <div className="heading-track text-xs text-gold mb-3">Evidence Engine</div>
          <h1 className="heading-track text-4xl sm:text-6xl mb-4">Documented Transformations.</h1>
        </div>

        <div className="space-y-10">
          {CASES.map((c) => (
            <div key={c.name} className="grid lg:grid-cols-5 gap-6 glass-panel rounded-sm p-6">
              <div className="lg:col-span-3">
                <Slider />
              </div>
              <div className="lg:col-span-2">
                <div className="heading-track text-xs text-gold mb-2">{c.program}</div>
                <h3 className="heading-track text-2xl mb-6">{c.name}</h3>
                <div className="space-y-3">
                  {(["bf", "weight", "squat", "dead"] as const).map((k) => (
                    <div key={k} className="flex items-center justify-between border-b border-gold/10 py-2.5">
                      <span className="text-[10px] heading-track text-muted-foreground">
                        {k === "bf" ? "Body Fat" : k === "weight" ? "Body Weight" : k === "squat" ? "Squat 1RM" : "Deadlift 1RM"}
                      </span>
                      <span className="font-mono text-xs">
                        <span className="text-muted-foreground">{c.start[k]}</span>
                        <span className="text-gold mx-2">→</span>
                        <span className="text-gold-bright">{c.end[k]}</span>
                      </span>
                    </div>
                  ))}
                </div>
                <div className="mt-6">
                  <div className="text-[10px] heading-track text-gold mb-2">Stack Utilized</div>
                  <div className="flex flex-wrap gap-2">
                    {c.stack.map((s) => (
                      <span key={s} className="text-[10px] gold-border rounded-sm px-2.5 py-1 font-mono text-gold-bright">{s}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}

function Slider() {
  const [pos, setPos] = useState(50);
  const ref = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={ref}
      className="relative aspect-[4/3] rounded-sm overflow-hidden gold-border select-none cursor-ew-resize"
      onMouseMove={(e) => {
        if (!ref.current || e.buttons !== 1) return;
        const r = ref.current.getBoundingClientRect();
        setPos(Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100)));
      }}
      onTouchMove={(e) => {
        if (!ref.current) return;
        const r = ref.current.getBoundingClientRect();
        setPos(Math.min(100, Math.max(0, ((e.touches[0].clientX - r.left) / r.width) * 100)));
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-obsidian to-velvet flex items-center justify-center">
        <div className="heading-track text-5xl text-gold-bright/30">BEFORE</div>
      </div>
      <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
        <div className="absolute inset-0 bg-gradient-to-br from-gold/20 via-obsidian to-velvet flex items-center justify-center">
          <div className="heading-track text-5xl text-gold-bright">AFTER</div>
        </div>
      </div>
      <div className="absolute top-0 bottom-0 w-0.5 bg-gold-bright shadow-[0_0_20px_rgba(212,175,55,0.8)] pointer-events-none" style={{ left: `${pos}%` }}>
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-gold-bright text-obsidian flex items-center justify-center font-mono text-xs">⇆</div>
      </div>
    </div>
  );
}