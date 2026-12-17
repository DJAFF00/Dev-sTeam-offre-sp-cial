import { Globe, MapPin, QrCode, Star, type LucideIcon } from "lucide-react";
import { siteData, type Benefit } from "@/data/siteData";

const icons: Record<Benefit["icon"], LucideIcon> = {
  map: MapPin,
  globe: Globe,
  star: Star,
  qr: QrCode,
};

const tones: Record<Benefit["icon"], string> = {
  map: "bg-brand/15 text-brand dark:bg-brand/25 dark:text-brand-light",
  globe: "bg-brand/15 text-brand dark:bg-brand/25 dark:text-brand-light",
  star: "bg-amber/20 text-[#B45309] dark:text-amber",
  qr: "bg-brand/15 text-brand dark:bg-brand/25 dark:text-brand-light",
};

function BenefitCard({ b, className }: { b: Benefit; className: string }) {
  const Icon = icons[b.icon];
  return (
    <article className={`rounded-3xl bg-tint dark:bg-night-card p-6 ${className}`}>
      <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${tones[b.icon]}`}>
        <Icon className="h-5 w-5" aria-hidden />
      </span>
      <h3 className="mt-5 font-display text-lg font-bold leading-snug text-ink dark:text-white">{b.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{b.text}</p>
    </article>
  );
}

export default function Benefits() {
  const [a, b, c, d] = siteData.benefits;

  return (
    <section id="avantages" className="mx-auto max-w-[1100px] px-5 py-20 md:py-28">
      <div className="text-center">
        <h2 className="mx-auto max-w-xl font-display text-3xl font-bold leading-tight tracking-tight text-ink dark:text-white md:text-4xl">
          Tout ce qu’il vous faut. Rien de superflu.
        </h2>
        <p className="mx-auto mt-3 max-w-md text-sm text-slate-500 dark:text-slate-400">
          Un pack pensé pour être trouvé, inspirer confiance et recevoir des avis, sans jargon.
        </p>
      </div>

      <div className="mt-12 grid gap-4 lg:grid-cols-3">
        <BenefitCard b={a} className="lg:col-start-1 lg:row-start-1" />
        <BenefitCard b={b} className="lg:col-start-1 lg:row-start-2" />

        {/* Carte centrale : l'affiche QR Code */}
        <div className="flex items-center justify-center rounded-3xl bg-[linear-gradient(160deg,#B7A4FF_0%,#7C5CE8_100%)] p-6 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <div className="w-full max-w-[230px] rounded-2xl bg-white p-5 text-center shadow-2xl">
            <p className="font-display text-sm font-bold text-ink">Scannez et donnez votre avis</p>
            <QrCode className="mx-auto mt-3 h-28 w-28 text-ink" strokeWidth={1.4} aria-hidden />
            <div className="mt-3 flex justify-center" aria-label="5 étoiles sur 5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-5 w-5 text-amber" fill="currentColor" />
              ))}
            </div>
            <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">Votre affiche, prête à imprimer</p>
          </div>
        </div>

        <BenefitCard b={c} className="lg:col-start-3 lg:row-start-1" />
        <BenefitCard b={d} className="lg:col-start-3 lg:row-start-2" />
      </div>
    </section>
  );
}
