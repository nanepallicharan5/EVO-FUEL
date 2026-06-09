import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronDown, Send, Mail, Instagram, Youtube } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { TELEGRAM_URL } from "@/lib/telegram";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — EvoFuel" },
      { name: "description", content: "Reach the EvoFuel performance concierge. Telegram-first, with technical FAQ." },
    ],
  }),
  component: ContactPage,
});

const FAQ = [
  { q: "How is EvoFuel different from retail supplements?", a: "We bypass distribution intermediaries entirely, eliminating counterfeit risk and preserving cold-chain freshness." },
  { q: "Will I experience digestive bloat?", a: "No. Our formulations exclude xanthan gum, carrageenan, and high-osmolar fillers known to cause gastric distress." },
  { q: "Where are raw materials sourced?", a: "Whey from grass-fed European bovine herds; creatine from German Creapure® facilities; amino acids from pharmaceutical-grade fermentation in Japan." },
  { q: "Is direct shipping secure?", a: "Yes. Concierge orders ship double-sealed with tamper-evident packaging and tracked delivery in every market we serve." },
];

function ContactPage() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <PageShell>
      <section className="mx-auto max-w-5xl px-5 py-16">
        <div className="text-center mb-12">
          <div className="heading-track text-xs text-gold mb-3">Control Center</div>
          <h1 className="heading-track text-4xl sm:text-6xl mb-4">Get In Contact.</h1>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-16">
          <a href={TELEGRAM_URL} target="_blank" rel="noopener" className="glass-panel rounded-sm p-8 hover:border-gold/50 transition-all group">
            <Send className="w-8 h-8 text-gold-bright mb-5" />
            <div className="heading-track text-xs text-gold mb-2">Priority Channel</div>
            <div className="heading-track text-xl mb-2">Telegram Concierge</div>
            <p className="text-sm text-muted-foreground">Real-time ordering, batch verification, and athlete support.</p>
            <div className="font-mono text-xs text-gold-bright mt-5 group-hover:translate-x-1 transition-transform">t.me/EvoFuelNutritionBot →</div>
          </a>
          <div className="glass-panel rounded-sm p-8">
            <Mail className="w-8 h-8 text-gold-bright mb-5" />
            <div className="heading-track text-xs text-gold mb-2">Press & Partnerships</div>
            <div className="heading-track text-xl mb-2">concierge@evofuel.io</div>
            <p className="text-sm text-muted-foreground">For media, sponsorships, and laboratory inquiries.</p>
            <div className="flex gap-3 mt-5">
              <a href="#" className="p-2 gold-border rounded-sm text-gold hover:text-gold-bright"><Instagram className="w-4 h-4" /></a>
              <a href="#" className="p-2 gold-border rounded-sm text-gold hover:text-gold-bright"><Youtube className="w-4 h-4" /></a>
            </div>
          </div>
        </div>

        <div className="heading-track text-xs text-gold mb-3 text-center">Technical FAQ</div>
        <h2 className="heading-track text-3xl text-center mb-10">Common Inquiries.</h2>

        <div className="space-y-3">
          {FAQ.map((f, i) => (
            <div key={i} className="glass-panel rounded-sm overflow-hidden">
              <button onClick={() => setOpen(open === i ? null : i)} className="w-full p-5 flex items-center justify-between text-left">
                <span className="heading-track text-sm">{f.q}</span>
                <ChevronDown className={`w-5 h-5 text-gold transition-transform ${open === i ? "rotate-180" : ""}`} />
              </button>
              {open === i && (
                <div className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed border-t border-gold/10 pt-4">{f.a}</div>
              )}
            </div>
          ))}
        </div>
      </section>
    </PageShell>
  );
}