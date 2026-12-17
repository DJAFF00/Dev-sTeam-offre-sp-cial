import { Clock, Globe, MapPin, Navigation, Phone, Star } from "lucide-react";

/** Aperçu d'une fiche Google Maps 5 étoiles (illustration, à placer dans un cadre de téléphone). */
export default function MockGoogleCard() {
  return (
    <div className="w-full">
      <div className="relative h-24 bg-gradient-to-br from-brand/25 via-slate-100 to-amber/25">
        <div className="absolute inset-0 opacity-60 [background-image:linear-gradient(#cbd5e1_1px,transparent_1px),linear-gradient(90deg,#cbd5e1_1px,transparent_1px)] [background-size:22px_22px]" />
        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-500 p-2 text-white shadow-lg">
          <MapPin className="h-4 w-4" fill="currentColor" />
        </span>
      </div>

      <div className="p-3 sm:p-4">
        <p className="font-display text-sm font-bold leading-tight text-ink sm:text-base">
          Atelier Ayélé, Couture & Retouches
        </p>
        <div className="mt-1.5 flex flex-wrap items-center gap-1">
          <span className="text-xs font-semibold text-body">5,0</span>
          <span className="flex" aria-label="5 étoiles sur 5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-3 w-3 text-amber" fill="currentColor" />
            ))}
          </span>
          <span className="text-[11px] text-slate-500">(10 avis)</span>
        </div>
        <p className="mt-1 text-[11px] text-slate-500">Couturier à Cotonou</p>

        <div className="mt-3 grid grid-cols-3 gap-1.5 text-center text-[10px] font-semibold">
          <span className="flex flex-col items-center gap-1 rounded-lg bg-brand px-0.5 py-2 text-white">
            <Navigation className="h-3.5 w-3.5" /> Itinéraire
          </span>
          <span className="flex flex-col items-center gap-1 rounded-lg border border-line px-0.5 py-2 text-body">
            <Phone className="h-3.5 w-3.5" /> Appeler
          </span>
          <span className="flex flex-col items-center gap-1 rounded-lg border border-line px-0.5 py-2 text-body">
            <Globe className="h-3.5 w-3.5" /> Site
          </span>
        </div>

        <ul className="mt-3 space-y-1.5 text-[11px] text-slate-600">
          <li className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-brand-dark" /> Rue des Cocotiers, Cotonou
          </li>
          <li className="flex items-center gap-2">
            <Clock className="h-3.5 w-3.5 shrink-0 text-brand-dark" />
            <span><span className="font-semibold text-brand-dark">Ouvert</span> jusqu’à 19 h</span>
          </li>
        </ul>

        <div className="mt-4 rounded-lg bg-slate-50 p-2.5 text-[11px] text-slate-600">
          <span className="font-semibold text-ink">Awa K.</span> : Travail soigné et livré à temps, je recommande !
        </div>
      </div>
    </div>
  );
}
