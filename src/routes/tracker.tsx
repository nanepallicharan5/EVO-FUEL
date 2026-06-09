import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Droplet, Flame } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";

export const Route = createFileRoute("/tracker")({
  head: () => ({
    meta: [
      { title: "Diet & Water Tracker — EvoFuel" },
      { name: "description", content: "Daily macro and hydration tracking dashboard with streak engine." },
    ],
  }),
  component: TrackerPage,
});

const TARGETS = { p: 180, c: 250, f: 70, water: 3500 };

function TrackerPage() {
  const [water, setWater] = useState(750);
  const [p, setP] = useState(80);
  const [c, setC] = useState(120);
  const [f, setF] = useState(35);
  const [streak] = useState(14);

  return (
    <PageShell>
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="text-center mb-12">
          <div className="heading-track text-xs text-gold mb-3">Lifestyle Tracker</div>
          <h1 className="heading-track text-4xl sm:text-6xl mb-4">Daily Discipline.</h1>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* WATER */}
          <div className="glass-panel rounded-sm p-8 text-center">
            <div className="heading-track text-xs text-gold mb-6">Hydration</div>
            <div className="relative w-40 h-56 mx-auto mb-6 border-2 border-gold/40 rounded-sm overflow-hidden">
              <div
                className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-cobalt to-cobalt/40 transition-all duration-700"
                style={{ height: `${Math.min(100, (water / TARGETS.water) * 100)}%` }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <Droplet className="w-10 h-10 text-foreground/80" />
              </div>
            </div>
            <div className="heading-track text-3xl text-gold-bright">{water}<span className="text-sm text-muted-foreground"> / {TARGETS.water}ml</span></div>
            <div className="flex gap-2 mt-6 justify-center">
              <button onClick={() => setWater((w) => Math.min(TARGETS.water * 1.5, w + 250))} className="btn-ghost-gold !py-2 !px-4 text-[10px]">+250ml</button>
              <button onClick={() => setWater((w) => Math.min(TARGETS.water * 1.5, w + 500))} className="btn-ghost-gold !py-2 !px-4 text-[10px]">+500ml</button>
              <button onClick={() => setWater(0)} className="btn-ghost-gold !py-2 !px-4 text-[10px]">Reset</button>
            </div>
          </div>

          {/* MACROS */}
          <div className="glass-panel rounded-sm p-8 lg:col-span-2 space-y-6">
            <div className="heading-track text-xs text-gold mb-2">Macronutrient Intake</div>
            {[
              { l: "Protein", v: p, set: setP, max: TARGETS.p, color: "#D4AF37" },
              { l: "Carbohydrates", v: c, set: setC, max: TARGETS.c, color: "#F7E7A1" },
              { l: "Fats", v: f, set: setF, max: TARGETS.f, color: "#A0822C" },
            ].map((m) => (
              <div key={m.l}>
                <div className="flex justify-between mb-2">
                  <span className="heading-track text-xs text-foreground">{m.l}</span>
                  <span className="font-mono text-xs text-gold-bright">{m.v}g / {m.max}g</span>
                </div>
                <div className="h-2 bg-obsidian rounded-full overflow-hidden mb-2">
                  <div
                    className="h-full transition-all duration-500 rounded-full"
                    style={{ width: `${Math.min(100, (m.v / m.max) * 100)}%`, background: m.color }}
                  />
                </div>
                <input type="range" min={0} max={m.max * 1.5} value={m.v} onChange={(e) => m.set(+e.target.value)} className="w-full" style={{ accentColor: m.color }} />
              </div>
            ))}

            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gold/15">
              <Stat label="Calories" value={`${p*4 + c*4 + f*9}`} />
              <Stat label="Streak" value={`${streak}d`} icon={<Flame className="w-4 h-4 text-gold-bright" />} />
              <Stat label="Compliance" value={`${Math.round(((p/TARGETS.p + c/TARGETS.c + f/TARGETS.f) / 3) * 100)}%`} />
            </div>
          </div>
        </div>

        {/* STREAK */}
        <div className="glass-panel rounded-sm p-7 mt-6">
          <div className="heading-track text-xs text-gold mb-4">Consecutive Discipline · {streak} Days</div>
          <div className="grid grid-cols-14 gap-1.5" style={{ gridTemplateColumns: "repeat(28, 1fr)" }}>
            {Array.from({ length: 28 }).map((_, i) => (
              <div key={i} className={`aspect-square rounded-sm ${i < streak ? "bg-gold" : "bg-foreground/5"}`} />
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}

function Stat({ label, value, icon }: { label: string; value: string; icon?: React.ReactNode }) {
  return (
    <div className="text-center">
      <div className="flex items-center justify-center gap-1.5 heading-track text-2xl text-gold-bright">
        {icon}{value}
      </div>
      <div className="text-[10px] uppercase tracking-widest text-muted-foreground mt-1">{label}</div>
    </div>
  );
}