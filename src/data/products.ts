export type Product = {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  accent: "gold" | "cobalt" | "crimson" | "champagne";
  hero: string;
  description: string;
  highlights: { label: string; value: string }[];
  openLabel: { compound: string; mg: string; purpose: string }[];
  howItWorks: { phase: string; title: string; detail: string }[];
  goals: string[];
};

import whey from "@/assets/evofuel-whey.png.asset.json";
import creatine from "@/assets/evofuel-creatine.png.asset.json";
import bcaa from "@/assets/evofuel-bcaa.png.asset.json";
import preworkout from "@/assets/evofuel-preworkout.png.asset.json";
import performance from "@/assets/evofuel-performance.png.asset.json";

export const products: Product[] = [
  {
    slug: "evopure-whey-isolate",
    name: "EvoPure Whey Isolate",
    tagline: "Double Rich Chocolate",
    category: "Protein",
    accent: "gold",
    hero: whey.url,
    description:
      "Cross-flow micro-filtered whey isolate delivering 24g of clinically verified protein per serving with zero artificial thickeners.",
    highlights: [
      { label: "Protein", value: "24g" },
      { label: "BCAAs", value: "5.5g" },
      { label: "Glutamine", value: "4g" },
      { label: "Servings", value: "68" },
    ],
    openLabel: [
      { compound: "Cross-Flow Whey Isolate", mg: "27,000 mg", purpose: "Primary protein matrix" },
      { compound: "L-Leucine (added)", mg: "850 mg", purpose: "mTOR activation" },
      { compound: "Digestive Enzyme Blend", mg: "120 mg", purpose: "Gastric clearance" },
      { compound: "Sunflower Lecithin", mg: "200 mg", purpose: "Cold-water dispersion" },
    ],
    howItWorks: [
      { phase: "01", title: "Rapid Absorption", detail: "Hydrolysed peptide chains enter systemic circulation within 22 minutes." },
      { phase: "02", title: "mTOR Activation", detail: "Leucine threshold triggers muscle protein synthesis." },
      { phase: "03", title: "Sustained Recovery", detail: "Anti-catabolic window extends 3.5 hours post-ingestion." },
    ],
    goals: ["build", "recovery"],
  },
  {
    slug: "evocharge-creatine",
    name: "EvoCharge Creatine Monohydrate",
    tagline: "Micronized 200 Mesh",
    category: "Performance",
    accent: "champagne",
    hero: creatine.url,
    description:
      "Pharmaceutical-grade micronized creatine monohydrate. 83 clinical servings, zero fillers, third-party batch verified.",
    highlights: [
      { label: "Creatine", value: "3g" },
      { label: "Servings", value: "83" },
      { label: "Purity", value: "99.9%" },
      { label: "Mesh", value: "200" },
    ],
    openLabel: [
      { compound: "Creatine Monohydrate (Creapure®)", mg: "3,000 mg", purpose: "ATP recycling substrate" },
    ],
    howItWorks: [
      { phase: "01", title: "Saturation", detail: "Intramuscular phosphocreatine stores load over 14 days." },
      { phase: "02", title: "ATP Recycling", detail: "Donates phosphate to ADP, restoring rapid contractile energy." },
      { phase: "03", title: "Volumization", detail: "Osmotic cellular hydration drives anabolic signaling." },
    ],
    goals: ["strength", "performance"],
  },
  {
    slug: "evointra-bcaa-5000",
    name: "EvoIntra BCAA 5000",
    tagline: "Blue Raspberry",
    category: "Intra-Workout",
    accent: "cobalt",
    hero: bcaa.url,
    description:
      "2:1:1 instantized branched-chain amino acids engineered for sustained mid-workout endurance and recovery acceleration.",
    highlights: [
      { label: "BCAAs", value: "5g" },
      { label: "Ratio", value: "2:1:1" },
      { label: "Servings", value: "30" },
      { label: "Caffeine", value: "0mg" },
    ],
    openLabel: [
      { compound: "L-Leucine", mg: "2,500 mg", purpose: "Anabolic trigger" },
      { compound: "L-Isoleucine", mg: "1,250 mg", purpose: "Glucose uptake" },
      { compound: "L-Valine", mg: "1,250 mg", purpose: "Endurance substrate" },
      { compound: "Electrolyte Blend", mg: "320 mg", purpose: "Hydration mechanics" },
    ],
    howItWorks: [
      { phase: "01", title: "Plasma Saturation", detail: "Instantized BCAAs enter bloodstream within 10 minutes." },
      { phase: "02", title: "Fatigue Suppression", detail: "Outcompetes tryptophan for blood-brain barrier transport." },
      { phase: "03", title: "Recovery Bridge", detail: "Preserves lean tissue during glycogen-depleted training." },
    ],
    goals: ["recovery", "performance"],
  },
  {
    slug: "evoignite-pre-workout",
    name: "EvoIgnite Pre-Workout",
    tagline: "Fruit Punch",
    category: "Pre-Workout",
    accent: "crimson",
    hero: preworkout.url,
    description:
      "Explosive energy, surgical focus, vascular pumps. Fully disclosed milligram dosing — no proprietary smokescreens.",
    highlights: [
      { label: "Citrulline", value: "6g" },
      { label: "Beta-Alanine", value: "3.2g" },
      { label: "Caffeine", value: "350mg" },
      { label: "Servings", value: "30" },
    ],
    openLabel: [
      { compound: "L-Citrulline Malate 2:1", mg: "6,000 mg", purpose: "Nitric oxide precursor" },
      { compound: "Beta-Alanine (CarnoSyn®)", mg: "3,200 mg", purpose: "Lactic threshold delay" },
      { compound: "Caffeine Anhydrous", mg: "300 mg", purpose: "CNS stimulation" },
      { compound: "DiCaffeine Malate", mg: "50 mg", purpose: "Sustained-release energy" },
      { compound: "L-Tyrosine", mg: "1,500 mg", purpose: "Catecholamine support" },
    ],
    howItWorks: [
      { phase: "01", title: "CNS Priming", detail: "Caffeine + tyrosine elevate alertness and focus within 25 minutes." },
      { phase: "02", title: "Vascular Expansion", detail: "Citrulline drives NO production, increasing blood flow." },
      { phase: "03", title: "Lactic Buffer", detail: "Beta-alanine raises muscular carnosine over 4 weeks." },
    ],
    goals: ["strength", "performance"],
  },
  {
    slug: "evoseries-performance-stack",
    name: "EvoSeries Performance Stack",
    tagline: "All-In-One Formula",
    category: "Stack",
    accent: "crimson",
    hero: performance.url,
    description:
      "The complete unified performance formula — energy, endurance, focus, and strength engineered into one premium tier.",
    highlights: [
      { label: "Energy", value: "8K" },
      { label: "Endurance", value: "Max" },
      { label: "Focus", value: "Elite" },
      { label: "Strength", value: "Peak" },
    ],
    openLabel: [
      { compound: "Citrulline Malate", mg: "8,000 mg", purpose: "Vascular pump" },
      { compound: "Beta-Alanine", mg: "3,200 mg", purpose: "Lactic buffer" },
      { compound: "Creatine Monohydrate", mg: "5,000 mg", purpose: "ATP regeneration" },
      { compound: "Caffeine Matrix", mg: "300 mg", purpose: "Cognitive arousal" },
      { compound: "L-Theanine", mg: "200 mg", purpose: "Smooth focus" },
    ],
    howItWorks: [
      { phase: "01", title: "Total Activation", detail: "Multi-pathway stimulation primes nervous and vascular systems." },
      { phase: "02", title: "Sustained Output", detail: "Combined creatine + beta-alanine extend training capacity." },
      { phase: "03", title: "Compounded Recovery", detail: "Stack synergy accelerates inter-session adaptation." },
    ],
    goals: ["build", "strength", "performance"],
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}