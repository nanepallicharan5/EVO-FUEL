import { createFileRoute } from "@tanstack/react-router";
import { PageShell } from "@/components/layout/PageShell";
import { ShieldCheck, FlaskConical, Lock } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — EvoFuel Nutrition" },
      { name: "description", content: "Founding values, sourcing philosophy, and counter-counterfeit mission of EvoFuel." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <PageShell>
      <section className="mx-auto max-w-4xl px-5 py-16">
        <div className="heading-track text-xs text-gold mb-3">Brand Narrative</div>
        <h1 className="heading-track text-4xl sm:text-6xl mb-10">Fuel The Evolution.</h1>
        <div className="space-y-6 text-foreground/85 leading-relaxed">
          <p>EvoFuel was forged in response to a fractured supplement industry — one
            distorted by proprietary blends, counterfeit reproductions, and shelf-life
            chemistry designed to cut margins rather than serve athletes.</p>
          <p>Our founders, after years inside contract manufacturing facilities,
            understood that the most aggressive innovation in sport nutrition would
            come not from new molecules — but from absolute transparency.</p>
          <p>Every EvoFuel batch is independently assayed. Every milligram of every
            active is declared. Every container ships sealed, dated, and tamper-evident
            through a direct concierge channel — bypassing distribution networks where
            counterfeit product proliferates.</p>
        </div>

        <div className="grid sm:grid-cols-3 gap-5 mt-14">
          {[
            { ic: FlaskConical, t: "Clinical Sourcing", d: "Pharmaceutical-grade actives, verified at origin." },
            { ic: ShieldCheck, t: "Open Disclosure", d: "Zero proprietary blends. Every mg accounted for." },
            { ic: Lock, t: "Direct Channel", d: "Concierge fulfillment via secure Telegram protocol." },
          ].map((v) => (
            <div key={v.t} className="glass-panel rounded-sm p-6">
              <v.ic className="w-7 h-7 text-gold-bright mb-4" />
              <div className="heading-track text-sm mb-2">{v.t}</div>
              <p className="text-xs text-muted-foreground">{v.d}</p>
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}