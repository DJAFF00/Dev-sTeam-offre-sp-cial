/** Aperçu d'un site web moderne (illustration, à placer dans un cadre de téléphone). */
export default function MockWebsite() {
  return (
    <div className="w-full">
      <div className="mx-3 mb-2 truncate rounded-md bg-slate-100 px-2 py-1 text-center text-[10px] text-slate-500">
        atelier-ayele.com
      </div>

      <div className="bg-ink p-4">
        <p className="font-display text-base font-extrabold leading-snug text-white">
          Des vêtements sur mesure, prêts à temps.
        </p>
        <p className="mt-1.5 text-[10px] leading-relaxed text-slate-300">
          Couture, retouches et tenues de cérémonie à Cotonou.
        </p>
        <span className="mt-3 inline-block rounded-full bg-brand px-3 py-1.5 text-[10px] font-bold text-white">
          Commander sur WhatsApp
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2 p-3">
        {[
          ["Robes", "bg-amber/25"],
          ["Costumes", "bg-brand/20"],
          ["Retouches", "bg-slate-200"],
          ["Cérémonies", "bg-amber/15"],
        ].map(([label, tone]) => (
          <div key={label} className="rounded-xl border border-line p-2">
            <div className={`h-12 rounded-lg ${tone}`} />
            <p className="mt-1.5 text-[10px] font-semibold text-body">{label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
