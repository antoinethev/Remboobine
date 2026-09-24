import { Link, Outlet } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";


export function BrandLogo({ className = "" }: { className?: string }) {
  return (
    <Link
      to="/"
      aria-label="Remb∞bine"
      className={`inline-flex items-baseline font-display text-2xl font-bold tracking-tight text-primary ${className}`}
    >
      <span>Remb</span>
      <span aria-hidden className="mx-0.5 text-coral">∞</span>
      <span>bine</span>
    </Link>
  );
}

export function Header() {
  const nav = [
    { to: "/processus", label: "Processus" },
    { to: "/tarifs", label: "Tarifs" },
    { to: "/a-propos", label: "À propos" },
    { to: "/faq", label: "FAQ" },
  ] as const;

  const [mobileOpen, setMobileOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mobileOpen) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    };

    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    document.body.classList.add("overflow-hidden");

    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
      document.body.classList.remove("overflow-hidden");
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <BrandLogo />
        <nav className="hidden items-center gap-8 md:flex">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="text-sm font-medium text-primary/80 transition hover:text-coral"
              activeProps={{ className: "text-coral" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="rounded-full bg-primary px-3 py-2 text-xs font-semibold text-primary-foreground shadow-sm transition hover:bg-coral md:px-4 md:py-2 md:text-sm"
          >
            Confier mes bobines
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-controls="mobile-nav"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-primary/20 bg-cream/60 text-primary transition hover:border-coral hover:text-coral md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav"
          ref={panelRef}
          className="absolute inset-x-0 top-full border-b border-primary/10 bg-cream/95 shadow-lg backdrop-blur-lg md:hidden"
        >
          <nav className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-6">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-4 py-3 text-lg font-medium text-primary/90 transition hover:bg-primary/5 hover:text-coral"
                activeProps={{ className: "text-coral bg-primary/5" }}
              >
                {n.label}
              </Link>
            ))}
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 rounded-full bg-primary px-5 py-3 text-center text-sm font-semibold text-primary-foreground transition hover:bg-coral"
            >
              Confier mes bobines
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}


export function Footer() {
  return (
    <footer className="mt-24 border-t border-primary/10 bg-[oklch(0.94_0.045_68)]">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-3">
        <div className="md:col-span-2">
          <BrandLogo />
          <p className="mt-4 max-w-sm text-sm text-primary/70">
            Numérisation artisanale de films Super 8 et 8 mm. Vos souvenirs de famille,
            restaurés image par image, avec soin.
          </p>
          <p className="mt-6 text-sm text-primary/70">
            <a href="tel:+33766269483" className="font-medium text-coral hover:underline">07 66 26 94 83</a>
            <span className="mx-2">·</span>
            <a href="mailto:contact@remboobine.fr" className="font-medium text-coral hover:underline">contact@remboobine.fr</a>
          </p>
        </div>
        <div>
          <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-primary">Explorer</h4>
          <ul className="space-y-2 text-sm text-primary/80">
            <li><Link to="/processus" className="hover:text-coral">Le processus</Link></li>
            <li><Link to="/tarifs" className="hover:text-coral">Tarifs</Link></li>
            <li><Link to="/a-propos" className="hover:text-coral">À propos</Link></li>
            <li><Link to="/faq" className="hover:text-coral">Questions fréquentes</Link></li>
            <li><Link to="/contact" className="hover:text-coral">Contact</Link></li>
          </ul>
        </div>
      </div>
     <div className="border-t border-primary/10">
  <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-6 text-xs text-primary/60 md:flex-row">
    <p>© {new Date().getFullYear()} Remb∞bine — Numérisation Super 8 & 8 mm. Fait avec soin en France.</p>
    <div className="flex gap-4">
      <Link to="/mentions-legales" className="hover:text-coral">Mentions légales</Link>
      <Link to="/politique-de-confidentialite" className="hover:text-coral">Politique de confidentialité</Link>
    </div>
  </div>
</div>
    </footer>
  );
}

export function Breadcrumbs({ items }: { items: { to?: string; label: string }[] }) {
  return (
    <nav aria-label="Fil d'Ariane" className="mx-auto max-w-7xl px-6 pt-8 text-xs text-primary/60">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((it, i) => (
          <li key={i} className="flex items-center gap-2">
            {it.to ? (
              <Link to={it.to} className="hover:text-coral">{it.label}</Link>
            ) : (
              <span className="text-primary">{it.label}</span>
            )}
            {i < items.length - 1 && <span aria-hidden>›</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}

export function LayoutOutlet() {
  return (
    <PageShell>
      <Outlet />
    </PageShell>
  );
}
