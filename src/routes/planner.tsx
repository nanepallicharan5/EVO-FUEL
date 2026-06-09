import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Send, Activity } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { TELEGRAM_URL } from "@/lib/telegram";

export const Route = createFileRoute("/planner")({
  head: () => ({
    meta: [
      { title: "Diet Planner — EvoFuel Nutrition" },
      { name: "description", content: "Generate a precision macro plan using clinical TDEE equations and goal-based calorie targeting." },
    ],
  }),
  component: PlannerPage,
});

const ACTIVITY = [
  { id: "1.2", label: "Sedentary" },
  { id: "1.375", label: "Light" },
  { id: "1.55", label: "Moderate" },
  { id: "1.725", label: "Athletic" },
  { id: "1.9", label: "Elite" },
];
const GOALS = [
  { id: "gain", label: "Muscle Gain", mult: 1.15 },
  { id: "loss", label: "Fat Loss", mult: 0.8 },
  { id: "maint", label: "Maintenance", mult: 1 },
];

function PlannerPage() {
  const [age, setAge] = useState(28);
  const [gender, setGender] = useState<"m" | "f">("m");
  const [h, setH] = useState(180);
  const [w, setW] = useState(80);
  const [a, setA] = useState("1.55");
  const [g, setG] = useState("gain");
  const [result, setResult] = useState<null | { tdee: number; cal: number; p: number; c: number; f: number }>(null);

  function generate() {
    const bmr = gender === "m"
      ? 10 * w + 6.25 * h - 5 * age + 5
      : 10 * w + 6.25 * h - 5 * age - 161;
    const tdee = bmr * parseFloat(a);
    const mult = GOALS.find((x) => x.id === g)!.mult;
    const cal = Math.round(tdee * mult);
    const p = Math.round((cal * 0.35) / 4);
    const c = Math.round((cal * 0.4) / 4);
    const f = Math.round((cal * 0.25) / 9);
    setResult({ tdee: Math.round(tdee), cal, p, c, f });
  }

  return (
    <PageShell>
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="text-center mb-12">
          <div className="heading-track text-xs text-gold mb-3">Diagnostic Matrix</div>
          <h1 className="heading-track text-4xl sm:text-6xl mb-4">Interactive Diet Planner.</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Clinical macro targeting using Mifflin–St Jeor equations and goal-calibrated calorie zones.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-6">
          <div className="lg:col-span-2 glass-panel rounded-sm p-7 space-y-6">
            <Field label="Age">
              <input type="number" value={age} onChange={(e) => setAge(+e.target.value)} className="planner-input" />
            </Field>
            <Field label="Gender">
              <div className="grid grid-cols-2 gap-2">
                {(["m", "f"] as const).map((x) => (
                  <button key={x} onClick={() => setGender(x)} className={`py-2.5 rounded-sm text-[10px] heading-track ${gender === x ? "btn-gold !py-2.5" : "glass-panel"}`}>
                    {x === "m" ? "Male" : "Female"}
                  </button>
                ))}
              </div>
            </Field>
            <Field label={`Height: ${h} cm`}>
              <input type="range" min={140} max={220} value={h} onChange={(e) => setH(+e.target.value)} className="planner-range" />
            </Field>
            <Field label={`Weight: ${w} kg`}>
              <input type="range" min={40} max={160} value={w} onChange={(e) => setW(+e.target.value)} className="planner-range" />
            </Field>
            <Field label="Activity Index">
              <select value={a} onChange={(e) => setA(e.target.value)} className="planner-input">
                {ACTIVITY.map((x) => <option key={x.id} value={x.id}>{x.label}</option>)}
              </select>
            </Field>
            <Field label="Objective">
              <div className="grid grid-cols-3 gap-2">
                {GOALS.map((x) => (
                  <button key={x.id} onClick={() => setG(x.id)} className={`py-2.5 rounded-sm text-[9px] heading-track ${g === x.id ? "btn-gold !py-2.5 !px-1" : "glass-panel"}`}>
                    {x.label}
                  </button>
                ))}
              </div>
            </Field>
            <button onClick={generate} className="btn-gold w-full text-xs">
              Generate Performance Plan
            </button>
          </div>

          <div className="lg:col-span-3">
            {!result ? (
              <div className="glass-panel rounded-sm p-12 h-full flex flex-col items-center justify-center text-center">
                <Activity className="w-12 h-12 text-gold/40 mb-5" />
                <div className="heading-track text-sm text-muted-foreground">Awaiting diagnostic input</div>
                <p className="text-xs text-muted-foreground mt-3 max-w-xs">Fill in your metrics and generate a precision macro target.</p>
              </div>
            ) : (
              <div className="space-y-5">
                <div className="glass-panel rounded-sm p-7 text-center">
                  <div className="heading-track text-xs text-gold mb-2">Total Daily Energy Expenditure</div>
                  <div className="heading-track text-5xl text-gold-gradient">{result.cal}</div>
                  <div className="text-xs text-muted-foreground mt-2">kcal · target ({result.tdee} maintenance)</div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { l: "Protein", v: result.p, c: "#D4AF37" },
                    { l: "Carbs", v: result.c, c: "#F7E7A1" },
                    { l: "Fats", v: result.f, c: "#A0822C" },
                  ].map((m) => (
                    <div key={m.l} className="glass-panel rounded-sm p-5 text-center">
                      <Ring value={m.v} max={m.l === "Protein" ? 300 : 400} color={m.c} />
                      <div className="heading-track text-xs text-gold mt-3">{m.l}</div>
                      <div className="text-2xl heading-track text-foreground mt-1">{m.v}g</div>
                    </div>
                  ))}
                </div>
                <div className="glass-panel rounded-sm p-6">
                  <div className="heading-track text-xs text-gold mb-4">3-Day Performance Meal Plan</div>
                  <div className="space-y-3">
                    {[
                      "DAY 01 · Egg-white scramble · grilled salmon · jasmine rice · greek yogurt",
                      "DAY 02 · Steel-cut oats · chicken thigh · sweet potato · cottage cheese",
                      "DAY 03 · Whey isolate stack · lean sirloin · quinoa · almonds",
                    ].map((m) => (
                      <div key={m} className="text-xs font-mono text-muted-foreground border-l-2 border-gold pl-3 py-1">{m}</div>
                    ))}
                  </div>
                </div>
                <a href={TELEGRAM_URL} target="_blank" rel="noopener" className="btn-gold w-full inline-flex justify-center items-center gap-2 text-xs">
                  <Send className="w-4 h-4" /> Send Plan & View Compatible Stack
                </a>
              </div>
            )}
          </div>
        </div>
      </section>
      <style>{`
        .planner-input { width: 100%; background: transparent; border: 1px solid rgba(212,175,55,0.25); padding: 10px 14px; border-radius: 4px; color: inherit; font-family: var(--font-mono); font-size: 13px; }
        .planner-input:focus { outline: none; border-color: var(--gold); }
        .planner-range { width: 100%; accent-color: #D4AF37; }
      `}</style>
    </PageShell>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="heading-track text-[10px] text-gold mb-2">{label}</div>
      {children}
    </div>
  );
}

function Ring({ value, max, color }: { value: number; max: number; color: string }) {
  const pct = Math.min(1, value / max);
  const r = 32;
  const c = 2 * Math.PI * r;
  return (
    <svg width="84" height="84" viewBox="0 0 84 84" className="mx-auto">
      <circle cx="42" cy="42" r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="6" />
      <circle
        cx="42" cy="42" r={r} fill="none" stroke={color} strokeWidth="6"
        strokeDasharray={c} strokeDashoffset={c * (1 - pct)} strokeLinecap="round"
        transform="rotate(-90 42 42)"
      />
    </svg>
  );
}