import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Search } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { products } from "@/data/products";

export const Route = createFileRoute("/products")({
  head: () => ({
    meta: [
      { title: "Products — EvoFuel Nutrition" },
      { name: "description", content: "Signature open-label sports nutrition: whey isolate, creatine, BCAA, pre-workout and the EvoSeries stack." },
    ],
  }),
  component: ProductsPage,
});

function ProductsPage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("All");
  const cats = ["All", ...Array.from(new Set(products.map((p) => p.category)))];
  const filtered = products.filter(
    (p) =>
      (cat === "All" || p.category === cat) &&
      (p.name.toLowerCase().includes(q.toLowerCase()) || p.tagline.toLowerCase().includes(q.toLowerCase()))
  );

  return (
    <PageShell>
      <section className="mx-auto max-w-7xl px-5 py-16">
        <div className="mb-12 text-center">
          <div className="heading-track text-xs text-gold mb-3">Product Matrix</div>
          <h1 className="heading-track text-4xl sm:text-6xl mb-4">Signature Tiers.</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Five flagship formulations, each one open-labeled to the milligram and
            third-party batch verified.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 mb-10">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gold/60" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search formulations…"
              className="w-full glass-panel rounded-sm pl-10 pr-4 py-3 text-sm bg-transparent focus:outline-none focus:border-gold/50"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {cats.map((c) => (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={`px-4 py-2.5 rounded-sm text-[10px] heading-track transition-all ${
                  cat === c ? "btn-gold !py-2.5 !px-4" : "glass-panel text-muted-foreground hover:text-gold-bright"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p) => (
            <Link
              key={p.slug}
              to="/products/$slug"
              params={{ slug: p.slug }}
              className="product-card p-6 group"
            >
              <div className="aspect-square relative mb-5 overflow-hidden rounded-sm bg-obsidian/60">
                <div
                  className="absolute inset-0 blur-3xl opacity-30 group-hover:opacity-60 transition-opacity"
                  style={{
                    background:
                      p.accent === "cobalt"
                        ? "radial-gradient(circle, rgba(50,100,255,0.4), transparent 70%)"
                        : p.accent === "crimson"
                        ? "radial-gradient(circle, rgba(220,40,60,0.4), transparent 70%)"
                        : "radial-gradient(circle, rgba(212,175,55,0.4), transparent 70%)",
                  }}
                />
                <img src={p.hero} alt={p.name} className="relative w-full h-full object-cover" />
              </div>
              <div className="text-[10px] heading-track text-gold mb-2">{p.category}</div>
              <div className="heading-track text-base mb-1">{p.name}</div>
              <div className="text-xs text-muted-foreground mb-4">{p.tagline}</div>
              <div className="flex gap-2 flex-wrap pt-4 border-t border-gold/10">
                {p.highlights.slice(0, 3).map((h) => (
                  <span key={h.label} className="text-[10px] font-mono text-gold-bright">
                    {h.value} <span className="text-muted-foreground">{h.label}</span>
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>
    </PageShell>
  );
}