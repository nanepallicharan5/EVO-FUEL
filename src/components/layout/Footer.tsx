import { Link } from "@tanstack/react-router";
import { Logo } from "@/components/brand/Logo";
import { Send, Instagram, Youtube, Twitter } from "lucide-react";
import { TELEGRAM_URL } from "@/lib/telegram";

export function Footer() {
  return (
    <footer className="mt-32 border-t border-gold/15 bg-velvet/60 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-5 py-16 grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3 mb-5">
            <Logo className="h-12 w-12" />
            <div>
              <div className="heading-track text-gold-bright text-sm">EVOFUEL</div>
              <div className="text-xs text-muted-foreground tracking-widest uppercase">
                Fuel The Evolution
              </div>
            </div>
          </div>
          <p className="text-sm text-muted-foreground max-w-md leading-relaxed">
            Clinical sourcing. Open-label transparency. Engineered for athletes
            who refuse compromise. Direct-to-athlete via secure Telegram channel.
          </p>
          <a
            href={TELEGRAM_URL}
            target="_blank"
            rel="noopener"
            className="btn-gold mt-6 inline-flex items-center gap-2 text-[11px]"
          >
            <Send className="w-3.5 h-3.5" /> Order via Telegram
          </a>
        </div>
        <div>
          <div className="heading-track text-xs text-gold mb-4">Explore</div>
          <ul className="space-y-2.5 text-sm text-muted-foreground">
            <li><Link to="/products" className="hover:text-gold-bright">Products</Link></li>
            <li><Link to="/planner" className="hover:text-gold-bright">Diet Planner</Link></li>
            <li><Link to="/tracker" className="hover:text-gold-bright">Tracker</Link></li>
            <li><Link to="/supplements" className="hover:text-gold-bright">Supplement Guide</Link></li>
            <li><Link to="/science" className="hover:text-gold-bright">Science Center</Link></li>
          </ul>
        </div>
        <div>
          <div className="heading-track text-xs text-gold mb-4">Company</div>
          <ul className="space-y-2.5 text-sm text-muted-foreground">
            <li><Link to="/about" className="hover:text-gold-bright">About</Link></li>
            <li><Link to="/transformations" className="hover:text-gold-bright">Transformations</Link></li>
            <li><Link to="/contact" className="hover:text-gold-bright">Contact</Link></li>
          </ul>
          <div className="mt-6 flex gap-3">
            <a className="p-2 gold-border rounded-sm text-gold hover:text-gold-bright" href="#" aria-label="Instagram"><Instagram className="w-4 h-4" /></a>
            <a className="p-2 gold-border rounded-sm text-gold hover:text-gold-bright" href="#" aria-label="YouTube"><Youtube className="w-4 h-4" /></a>
            <a className="p-2 gold-border rounded-sm text-gold hover:text-gold-bright" href="#" aria-label="Twitter"><Twitter className="w-4 h-4" /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-gold/10 py-6 text-center text-xs text-muted-foreground tracking-widest uppercase">
        © {new Date().getFullYear()} EvoFuel Nutrition — All Rights Reserved
      </div>
    </footer>
  );
}