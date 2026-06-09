import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X, Send } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { TELEGRAM_URL } from "@/lib/telegram";

const NAV = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products" },
  { to: "/planner", label: "Diet Planner" },
  { to: "/tracker", label: "Tracker" },
  { to: "/supplements", label: "Supplements" },
  { to: "/science", label: "Science" },
  { to: "/transformations", label: "Transformations" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "py-2 backdrop-blur-2xl bg-velvet/70 border-b border-gold/15"
          : "py-4 bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 flex items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-3 group">
          <Logo className="h-10 w-10 transition-transform duration-500 group-hover:scale-110" />
          <span className="heading-track text-[13px] text-gold-bright hidden sm:block">
            EVOFUEL
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-7 text-[12px] heading-track">
          {NAV.slice(1, 8).map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="text-foreground/70 hover:text-gold-bright transition-colors duration-300"
              activeProps={{ className: "text-gold-bright" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={TELEGRAM_URL}
            target="_blank"
            rel="noopener"
            className="btn-gold text-[11px] hidden sm:inline-flex items-center gap-2"
          >
            <Send className="w-3.5 h-3.5" /> Order via Telegram
          </a>
          <button
            onClick={() => setOpen(true)}
            className="lg:hidden p-2 text-gold-bright"
            aria-label="Menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-50 transition-all duration-500 ${
          open ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <div
          className={`absolute inset-0 bg-velvet/90 backdrop-blur-2xl transition-opacity duration-500 ${
            open ? "opacity-100" : "opacity-0"
          }`}
          onClick={() => setOpen(false)}
        />
        <div
          className={`absolute right-0 top-0 h-full w-[85%] max-w-sm glass-panel p-8 transition-transform duration-500 ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex justify-between items-center mb-12">
            <Logo className="h-10 w-10" />
            <button onClick={() => setOpen(false)} className="text-gold-bright p-2">
              <X className="w-6 h-6" />
            </button>
          </div>
          <nav className="flex flex-col gap-5">
            {NAV.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="heading-track text-sm text-foreground/80 hover:text-gold-bright transition-colors"
              >
                {n.label}
              </Link>
            ))}
          </nav>
          <a
            href={TELEGRAM_URL}
            target="_blank"
            rel="noopener"
            className="btn-gold mt-10 inline-flex items-center gap-2 text-[11px] w-full justify-center"
          >
            <Send className="w-3.5 h-3.5" /> Order via Telegram
          </a>
        </div>
      </div>
    </header>
  );
}