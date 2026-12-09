# EvoFuel Nexus

You are a world-class Full-Stack Web Developer, Lead UI/UX Architect, and Premium Brand Engineer specializing in luxury, high-conversion e-commerce ecosystems. 

Your task is to build a flawless, fully functional, production-ready flagship platform for "EVOFUEL NUTRITION", an ultra-premium, science-backed sports nutrition and fitness transformation ecosystem. 

---

### I. VISUAL ENGINE & DESIGN CORE (BASED ON UPLOADED ASSETS)

Analyze and replicate the exact visual identity from the provided source images:

1.  **The EVOFUEL Logo:** A pristine, high-end geometric emblem seamlessly fusing a sharp capital letter "E", a commanding upward-pointing evolution arrow through the central axis, and a protective Spartan-inspired outer shield with 15-degree angular precision.

2.  **The Flagship Product Showcase:** A dark, cinematic luxury landscape. Products feature matte obsidian black containers, structured technical typography layouts, deep burnished gold metallic lids/accents, and clean subtle category color highlights (e.g., cobalt blue for BCAA, deep purple/crimson for Pre-Workout).

#### Design Token Specifications:

* **Primary Backgrounds:** Deep Obsidian Black (`#0B0B0B`), Solid Velvet Matte Black (`#050505`).

* **Primary Accents:** Rich Metallic 24K Gold (`#D4AF37`), Luxury Champagne Gold (`#F7E7A1`).

* **Supporting Gradients:** Luxury radial backlighting (`#1A1710` fading to `#0B0B0B`), premium glassmorphic overlays.

* **Typography Hierarchy:** * Headings: Bold, widely-tracked, uppercase Geometric Sans-Serif (`Montserrat`, `Inter` or system equivalent with letter-spacing `0.15em`).

    * Body & Technical Data: Highly legible, clean monospace/sans-serif hybrid (`Inter`, `JetBrains Mono` for macro grids) ensuring absolute scannability.

* **UI Characteristics:** Soft dynamic lighting effects, premium glassmorphism (ultra-fine white borders, blurred dark backdrops), crisp 90-degree outer boundaries with subtle 4px inner radius adjustments for interactive dashboard modules.

---

### II. GLOBAL ARCHITECTURE & SYSTEM RULES

1.  **Primary Conversion Action (The Telegram Engine):** This site does NOT feature a standard e-commerce cart checkout. Every single "Buy Now", "Order Package", "Secure Batch", or "Get Custom Diet" CTA must trigger a beautifully handled route or dedicated modal that points explicitly to the **EVOFUEL Telegram Ordering & Verification System** (`https://t.me/EvoFuelNutritionBot` or configured handler).

2.  **Navigation Infrastructure:** Provide a persistent, floating glassmorphic header tracking scroll position. Contains: Logo Monogram (left), dynamic navigation links (center), and a high-contrast premium CTA button reading `ORDER VIA TELEGRAM` (right). Includes a responsive, slide-out performance menu overlay for mobile viewports.

3.  **State Management & Interactivity:** Use local state to power the Interactive Diet Planner, real-time Diet Tracker, Supplement Finder, and dynamic search filter layers across product lists. All elements must feature premium CSS transitions ($duration: 300ms$, $easing: cubic-bezier(0.16, 1, 0.3, 1)$).

---

### III. COMPLETE PAGE-BY-PAGE SPECIFICATIONS

#### 1. HOMEPAGE (Flagship Luxury Showroom)

* **Hero Section:** Full-viewport cinematic layout. A central high-contrast floating render of the flagship EVOFUEL Whey Protein tub against a dark, golden-backlit radial glow.

    * *Headline:* "FUEL THE EVOLUTION." (Stacked, tracked, uppercase).

    * *Subheadline:* "Clinical Sourcing. Open Labels. Zero Gastric Bloat. Your physical transformation, precisely engineered."

    * *CTAs:* Primary solid gold button `SECURE VIA TELEGRAM` | Secondary ghost button `EXPLORE THE SCIENCE`.

* **The Transparency Strip:** A moving horizontal ticker tracking current unblinded independent batch assays (e.g., "BATCH EF-WPI-402: 91.2% VERIFIED PROTEIN... COMPLIANT HEAVY METAL CERTIFICATE PASSED...").

* **Goal-Based Navigation Matrix:** An interactive four-quadrant sector mapping explicit fitness targets: `[BUILD MUSCLE]`, `[INCREASE STRENGTH]`, `[IMPROVE RECOVERY]`, `[UNLOCK PERFORMANCE]`. Selecting a card dynamically modifies a featured product shelf directly below it, displaying relevant product recommendations.

* **Why Choose EvoFuel (The Antidote Section):** A premium grid contrasting industry shortcuts against EVOFUEL standards:

    * *Industry Cliché:* Vague Proprietary Blends vs. *EVOFUEL:* 100% Open-Label milligram accuracy.

    * *Industry Cliché:* Chemical Thickeners & Xanthan Gums vs. *EVOFUEL:* Zero-bloat fluid mechanics.

* **Telegram CTA Banner:** A lower-third screen wrapper mimicking a dark luxury lounge. Highlighting the security of ordering directly from source, completely bypassing counterfeit distribution networks.

#### 2. PRODUCTS SHOWCASE & INDIVIDUAL PRODUCT PAGES (PDP Matrix)

* **Main Product Grid:** Display five signature tiers as seen in the product showcase: `EvoPure Whey Isolate`, `EvoCharge Creatine Monohydrate`, `EvoIntra BCAA 5000`, `EvoIgnite Pre-Workout`, and `EvoSeries Performance Stack`.

* **Apple-Level Launch Template for Individual Product Pages:**

    * *Hero:* Large-scale packaging display using true color accent accents (e.g., Cobalt Blue glow effects illuminating the BCAA 5000 container edges).

    * *The Open-Label Accordion:* A beautifully designed technical spec sheet detailing exact milligram breakdowns for every active dose. No grouped terms allowed.

    * *How It Works Engine:* A structural 3-step animation timeline showing structural physiological uptake (e.g., Creatine ATP recycling phase -> Muscular volumization -> Accelerated recovery scale).

    * *Dynamic Lab Assay Lookup:* An interactive input box where typing a mock batch code (e.g., `EF-WPI-402`) reveals an official independent lab stamp showing verified compound purity metrics.

#### 3. INTERACTIVE DIET PLANNER (Premium Dashboard Tool)

* **The Diagnostic Matrix:** A structured input wizard requiring demographic variables: Age, Gender, Height (cm), Weight (kg), Activity Index (Sedentary to Elite Athlete), and target Objective (`[Muscle Gain]`, `[Fat Loss]`, `[Performance Maintenance]`).

* **The Output Engine:** Upon hitting `GENERATE PERFORMANCE PLAN`, calculate macro-nutrient thresholds using standard clinical equations. Display the results inside a beautiful dashboard:

    * Total Daily Energy Expenditure ($TDEE$) display card.

    * Dynamic circular progress arcs mapping exact Grams and Calories for Protein, Carbs, and Fats.

    * A structured, clean three-day meal plan featuring premium food items suited for high-performance recovery.

    * A dedicated CTA block: `SEND PLAN TO TELEGRAM & VIEW COMPATIBLE SUPPLEMENTS`.

#### 4. DIET & WATER TRACKER (App-Like Interface)

* An operational lifestyle tracking simulator.

* Users can interactively log daily water consumption (+250ml / +500ml actions) animating a central geometric glass element.

* Macro intake logger with interactive sliders tracking Protein, Carbohydrates, and Fats consumed against target ceilings.

* A calculated consecutive day streak tracking interface to inspire programmatic discipline.

#### 5. INTELLIGENT SUPPLEMENT GUIDE & SCIENCE CENTER

* **Interactive Recommendation Engine:** An intuitive, question-driven wizard recommending precise product pairings depending on targeted physical barriers (e.g., Mid-workout fatigue = `EvoIgnite Pre-Workout` + `EvoIntra BCAA 5000`).

* **Science Explainer Repository:** An educational hub featuring micro-articles written like a high-end medical research document. Every entry contains technical chemical diagrams detailing biological absorption pathways (e.g., *The Leucine Trigger Theory for Muscle Protein Synthesis*).

#### 6. TRANSFORMATION STORIES (The Evidence Engine)

* A premium, highly detailed case-study platform.

* **Interactive Before/After Slider:** A high-precision draggable split-screen element demonstrating actual physical composition transformations.

* **The Parameter Log:** Flawlessly pairs each visual transformation with a clean dashboard sidebar displaying raw bio-metrics: Starting vs. Ending Body Fat %, Functional Strength deltas (Squat/Deadlift metrics), and the exact 90-day EVOFUEL product stack utilized.

#### 7. ABOUT US, CONTACT, & INTEGRATED FAQ

* **The Brand Narrative:** A clean text layout detailing the brand's founding values: combating widespread industry counterfeiting and removing hidden proprietary formulations.

* **Contact Control Center:** Minimalist fields displaying direct channels, prioritizing the Telegram performance concierge hotline, accompanied by premium social media links.

* **The Technical FAQ:** An elegant accordion menu answering common product queries including digestive tolerance, raw material extraction metrics, and direct shipping security questions.

---

### IV. EXTENSIVE INTERACTIVE FLOWS & ANIMATION BLUEPRINT

* **Hover States:** All primary gold CTAs must implement a subtle reflective specular sheen animation running across the face from left to right on hover. Product cards must lift smoothly by exactly `4px` with a subtle increase in their underlying radial golden backlighting.

* **Page Transitions:** Implement a unified page entry fade effect to maintain a premium corporate presentation.

* **Mobile Fluidity:** Ensure absolute finger-friendly interactive layouts for all selector tabs, input sliders, and navigation panels on mobile screens.

Build the entire ecosystem now, ensuring every page looks fully polished, premium, and structurally complete.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://evo-fuel-genesis.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/08836d8b-08f5-4866-8487-baaa06364bb4).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
