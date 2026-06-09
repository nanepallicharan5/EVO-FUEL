import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";

export const Route = createFileRoute("/science")({
  head: () => ({
    meta: [
      { title: "Science Center — EvoFuel" },
      { name: "description", content: "Technical research repository explaining the chemistry behind EvoFuel formulations." },
    ],
  }),
  component: SciencePage,
});

const ARTICLES = [
  {
    title: "The Leucine Trigger Theory for Muscle Protein Synthesis",
    excerpt: "Examining the threshold dose of L-Leucine required to maximally activate mTORC1 signaling and downstream ribosomal translation.",
    body: "Leucine acts as a metabolic signaling molecule, binding to Sestrin2 and disinhibiting GATOR2, which activates Rheb-mediated mTORC1 phosphorylation. Clinical literature converges on a 2.5–3.0g leucine threshold per feeding to maximize anabolic signaling in trained individuals.",
    tag: "Anabolism",
  },
  {
    title: "ATP Resynthesis & The Phosphocreatine Buffer",
    excerpt: "How intramuscular creatine saturation extends maximal contractile output during anaerobic effort.",
    body: "Phosphocreatine donates its high-energy phosphate to ADP via the creatine kinase reaction, regenerating ATP within milliseconds. Saturation protocols at 0.3g/kg elevate intramuscular stores by 20–40%.",
    tag: "Energy Systems",
  },
  {
    title: "L-Citrulline & Endothelial Nitric Oxide Release",
    excerpt: "Bypassing first-pass hepatic clearance for sustained NO-mediated vasodilation.",
    body: "Oral citrulline outperforms arginine for plasma arginine concentration due to its evasion of intestinal arginase. Resulting NO production drives mechanical hyperemia and substrate delivery.",
    tag: "Vascular",
  },
  {
    title: "Beta-Alanine & The Carnosine Lactic Buffer",
    excerpt: "Chronic supplementation raises type-II fibre carnosine, delaying H⁺ accumulation.",
    body: "Sustained beta-alanine intake (3.2g/day for 28 days) elevates muscular carnosine by ~64%, increasing intracellular pH buffering and extending high-intensity work capacity above lactate threshold.",
    tag: "Endurance",
  },
];

function SciencePage() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <PageShell>
      <section className="mx-auto max-w-5xl px-5 py-16">
        <div className="text-center mb-12">
          <div className="heading-track text-xs text-gold mb-3">Research Repository</div>
          <h1 className="heading-track text-4xl sm:text-6xl mb-4">The Science Center.</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Concise technical micro-papers explaining the biochemistry behind every active compound in the EvoFuel system.
          </p>
        </div>

        <div className="space-y-3">
          {ARTICLES.map((a, i) => (
            <div key={i} className="glass-panel rounded-sm overflow-hidden">
              <button onClick={() => setOpen(open === i ? null : i)} className="w-full p-6 flex items-start gap-5 text-left">
                <span className="font-mono text-xs text-gold-bright mt-1">0{i + 1}</span>
                <div className="flex-1">
                  <div className="text-[10px] heading-track text-gold mb-2">{a.tag}</div>
                  <div className="heading-track text-base sm:text-lg mb-2">{a.title}</div>
                  <p className="text-sm text-muted-foreground">{a.excerpt}</p>
                </div>
                <ChevronDown className={`w-5 h-5 text-gold transition-transform ${open === i ? "rotate-180" : ""}`} />
              </button>
              {open === i && (
                <div className="px-6 pb-7 pl-[68px] text-sm text-foreground/80 leading-relaxed border-t border-gold/10 pt-5">
                  {a.body}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}