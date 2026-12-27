import { createFileRoute } from "@tanstack/react-router";
import { PageShell, Breadcrumbs } from "@/components/site-chrome";
import { ReelPricing } from "@/components/reel-pricing";
import { reelOptions } from "@/components/reel-prices";

export const Route = createFileRoute("/tarifs")({
  head: () => ({
    meta: [
      { title: "Tarifs numérisation Super 8 & 8 mm — Remb∞bine" },
      { name: "description", content: "Numérisation Super 8 et 8 mm : petite bobine 10 €, moyenne 14 €, grande 18 €. Guide des tailles et devis gratuit sous 24h." },
      { property: "og:title", content: "Tarifs — Remb∞bine" },
      { property: "og:description", content: "Trois tailles, trois prix : 10 €, 14 € et 18 € par bobine." },
      { property: "og:url", content: "/tarifs" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/tarifs" }],
  }),
  component: TarifsPage,
});

function TarifsPage() {
  return (
    <PageShell>
      <Breadcrumbs items={[{ to: "/", label: "Accueil" }, { label: "Tarifs" }]} />
      <section className="mx-auto max-w-7xl px-6 py-16">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-coral">Tarifs</p>
        <h1 className="mt-3 max-w-3xl font-display text-5xl font-semibold text-primary">Un devis gratuit et sans engagement en 24h</h1>
        <p className="mt-5 max-w-2xl text-lg text-primary/75">
          Trois tailles, trois prix par bobine. Identifiez le diamètre de vos bobines avec notre guide.
          Le devis final est toujours gratuit et sans engagement.
        </p>
        <div className="mt-8">
          <ReelPricing firstImage />
        </div>

        <div className="mt-20">
          <h2 className="font-display text-3xl text-primary">Options & suppléments</h2>
          <div className="mt-6 divide-y divide-primary/10 rounded-2xl border border-primary/10 bg-cream/70">
            {reelOptions.map((s) => (
              <div key={s.name} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 p-5">
                <span className="min-w-0 text-primary">{s.name}</span>
                <span className="whitespace-nowrap text-right font-display text-lg text-coral">{s.price} €</span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-primary/60">Tarifs TTC susceptibles d'ajustement selon complexité. Devis final toujours communiqué avant démarrage.</p>
        </div>
      </section>
    </PageShell>
  );
}
