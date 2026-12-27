import { Link } from "@tanstack/react-router";
import guide from "@/assets/guide-tailles-bobines.jpeg.asset.json";
import { reelPrices } from "./reel-prices";

export function ReelPricing({ firstImage = false }: { firstImage?: boolean }) {
  return (
    <div data-testid="reel-pricing">
      <figure className="overflow-hidden rounded-3xl border border-primary/10 bg-cream/60">
        <img
          src={guide.url}
          alt="Guide des tailles des bobines Super 8 et 8 mm : petite de 7,5 cm, moyenne de 12,5 cm et grande de 18 cm de diamètre."
          width={1920}
          height={1080}
          loading={firstImage ? "eager" : "lazy"}
          fetchPriority={firstImage ? "high" : "auto"}
          className="block h-auto w-full"
        />
        <figcaption className="px-5 py-4 text-center text-sm text-primary/70">
          Mesurez le diamètre de vos bobines pour retrouver le tarif correspondant.
        </figcaption>
      </figure>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {reelPrices.map((reel) => (
          <div key={reel.name} className="rounded-3xl border border-primary/10 bg-cream/60 p-6 lg:p-8">
            <h3 className="font-display text-2xl text-primary">{reel.name}</h3>
            <p className="mt-2 text-sm text-primary/65">Diamètre : {reel.diameter}</p>
            <p className="mt-5 flex items-baseline gap-2 text-primary">
              <span className="font-display text-4xl">{reel.price} €</span>
              <span className="whitespace-nowrap text-sm text-primary/65">/ bobine</span>
            </p>
          </div>
        ))}
      </div>
      <div className="mt-6 rounded-2xl bg-primary/5 px-6 py-5">
        <p className="text-sm leading-relaxed text-primary/80">
          Pour chaque bobine : numérisation en <strong>1080p Full HD (.mp4)</strong> et lien de téléchargement sécurisé. Clé USB en option.
        </p>
      </div>
      <div className="mt-8 text-center">
        <Link to="/contact" className="inline-block rounded-full bg-primary px-7 py-3 text-sm font-semibold text-primary-foreground transition hover:bg-coral">
          Demander un devis
        </Link>
      </div>
    </div>
  );
}
