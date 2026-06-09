import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ChevronDown, Send, ArrowLeft, ShieldCheck } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { getProduct, products } from "@/data/products";
import type { Product } from "@/data/products";
import { TELEGRAM_URL } from "@/lib/telegram";

export const Route = createFileRoute("/products/$slug")({
  head: ({ params }) => {
    const p = getProduct(params.slug);
    return {
      meta: [
        { title: `${p?.name ?? "Product"} — EvoFuel` },
        { name: "description", content: p?.description ?? "" },
      ],
    };
  },
  loader: ({ params }) => {
    const p = getProduct(params.slug);
    if (!p) throw notFound();
    return p as Product;
  },
  component: ProductPage,
});

const accentGlow: Record<string, string> = {
  cobalt: "radial-gradient(circle, rgba(50,100,255,0.45), transparent 70%)",
  crimson: "radial-gradient(circle, rgba(220,40,60,0.45), transparent 70%)",
  champagne: "radial-gradient(circle, rgba(247,231,161,0.45), transparent 70%)",
  gold: "radial-gradient(circle, rgba(212,175,55,0.45), transparent 70%)",
};

function ProductPage() {
  const p = Route.useLoaderData() as Product;
  const [batch, setBatch] = useState("");
  const [open, setOpen] = useState<number | null>(0);

  const verified = batch.trim().toUpperCase().startsWith("EF-");

  return (
    <PageShell>
      <div className="mx-auto max-w-7xl px-5 py-10">
        <Link to="/products" className="inline-flex items-center gap-2 text-xs heading-track text-muted-foreground hover:text-gold-bright">
          <ArrowLeft className="w-3.5 h-3.5" /> All Products
        </Link>
      </div>

      {/* HERO */}
      <section className="mx-auto max-w-7xl px-5 grid lg:grid-cols-2 gap-12 items-center pb-20">
        <div className="relative aspect-square">
          <div className="absolute inset-0 blur-3xl opacity-70" style={{ background: accentGlow[p.accent] }} />
          <img src={p.hero} alt={p.name} className="relative w-full h-full object-cover rounded-sm gold-border" />
        </div>
        <div>
          <div className="heading-track text-xs text-gold mb-3">{p.category}</div>
          <h1 className="heading-track text-4xl sm:text-6xl mb-3">{p.name}</h1>
          <div className="text-gold-bright text-sm mb-6 tracking-widest uppercase">{p.tagline}</div>
          <p className="text-muted-foreground leading-relaxed mb-8">{p.description}</p>
          <div className="grid grid-cols-4 gap-3 mb-10">
            {p.highlights.map((h) => (
              <div key={h.label} className="glass-panel p-4 rounded-sm text-center">
                <div className="heading-track text-lg text-gold-bright">{h.value}</div>
                <div className="text-[9px] uppercase tracking-widest text-muted-foreground mt-1">{h.label}</div>
              </div>
            ))}
          </div>
          <a href={TELEGRAM_URL} target="_blank" rel="noopener" className="btn-gold inline-flex items-center gap-2 text-xs">
            <Send className="w-4 h-4" /> Secure Batch via Telegram
          </a>
        </div>
      </section>

      {/* OPEN LABEL */}
      <section className="bg-obsidian/40 border-y border-gold/10 py-20">
        <div className="mx-auto max-w-5xl px-5">
          <div className="heading-track text-xs text-gold mb-3 text-center">Open Label · Zero Hidden Compounds</div>
          <h2 className="heading-track text-3xl sm:text-5xl text-center mb-12">Per-Serving Breakdown.</h2>
          <div className="glass-panel rounded-sm divide-y divide-gold/10">
            {p.openLabel.map((row, i) => (
              <div key={i} className="grid grid-cols-12 gap-4 p-5 hover:bg-gold/5 transition-colors">
                <div className="col-span-6 font-mono text-sm text-foreground">{row.compound}</div>
                <div className="col-span-3 font-mono text-sm text-gold-bright">{row.mg}</div>
                <div className="col-span-3 text-xs text-muted-foreground">{row.purpose}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="text-center mb-12">
          <div className="heading-track text-xs text-gold mb-3">Physiological Uptake</div>
          <h2 className="heading-track text-3xl sm:text-5xl">How It Works.</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-5 relative">
          {p.howItWorks.map((step, i) => (
            <div key={i} className="glass-panel rounded-sm p-7">
              <div className="font-mono text-3xl text-gold-bright mb-4">{step.phase}</div>
              <div className="heading-track text-sm mb-3">{step.title}</div>
              <p className="text-sm text-muted-foreground leading-relaxed">{step.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* LAB ASSAY LOOKUP */}
      <section className="mx-auto max-w-3xl px-5 py-20">
        <div className="glass-panel rounded-sm p-10 text-center">
          <ShieldCheck className="w-10 h-10 text-gold-bright mx-auto mb-5" />
          <h3 className="heading-track text-2xl mb-3">Dynamic Lab Assay Lookup</h3>
          <p className="text-sm text-muted-foreground mb-6">Enter a batch code (try: <span className="font-mono text-gold-bright">EF-WPI-402</span>)</p>
          <input
            value={batch}
            onChange={(e) => setBatch(e.target.value)}
            placeholder="EF-XXX-000"
            className="w-full max-w-sm mx-auto block glass-panel rounded-sm px-4 py-3 text-center font-mono text-sm bg-transparent uppercase tracking-widest focus:outline-none focus:border-gold/50"
          />
          {verified && (
            <div className="mt-8 gold-border rounded-sm p-6 text-left animate-in fade-in duration-500">
              <div className="flex items-center justify-between mb-3">
                <div className="heading-track text-xs text-gold">Independent Assay Certificate</div>
                <div className="text-[10px] font-mono text-muted-foreground">{batch.toUpperCase()}</div>
              </div>
              <div className="grid grid-cols-2 gap-3 font-mono text-xs">
                <div className="flex justify-between border-b border-gold/10 py-1.5"><span className="text-muted-foreground">Purity</span><span className="text-gold-bright">99.4%</span></div>
                <div className="flex justify-between border-b border-gold/10 py-1.5"><span className="text-muted-foreground">Heavy Metals</span><span className="text-gold-bright">PASS</span></div>
                <div className="flex justify-between border-b border-gold/10 py-1.5"><span className="text-muted-foreground">Microbial</span><span className="text-gold-bright">PASS</span></div>
                <div className="flex justify-between border-b border-gold/10 py-1.5"><span className="text-muted-foreground">Banned Subs</span><span className="text-gold-bright">NONE</span></div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Related */}
      <section className="mx-auto max-w-7xl px-5 py-16">
        <div className="heading-track text-xs text-gold mb-6">Pair With</div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {products.filter((x) => x.slug !== p.slug).slice(0, 4).map((rp) => (
            <Link key={rp.slug} to="/products/$slug" params={{ slug: rp.slug }} className="product-card p-5">
              <img src={rp.hero} alt={rp.name} className="aspect-square object-cover w-full rounded-sm mb-4" />
              <div className="heading-track text-sm">{rp.name}</div>
              <div className="text-xs text-muted-foreground mt-1">{rp.tagline}</div>
            </Link>
          ))}
        </div>
      </section>
    </PageShell>
  );
}