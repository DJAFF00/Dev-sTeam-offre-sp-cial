import { ArrowRight, Check } from "lucide-react";
import { siteData } from "@/data/siteData";
import { whatsappLink } from "@/lib/whatsapp";

export default function Offer() {
  const { offer } = siteData;

  return (
    <div className="mx-auto max-w-[1000px] px-3 md:px-5">
      <section id="offre" className="rounded-[2rem] bg-ink dark:border dark:border-night-line dark:bg-night-card">
        <div className="grid items-center gap-8 px-6 py-12 md:grid-cols-[1fr_auto] md:gap-12 md:px-12 md:py-14">
          <div className="text-center md:max-w-sm md:text-left">
            <h2 className="font-display text-2xl font-bold leading-tight tracking-tight text-white md:text-3xl">
              {offer.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">{offer.intro}</p>
          </div>

          <div className="mx-auto w-full max-w-[380px] rounded-3xl bg-[linear-gradient(160deg,#7C5CE8_0%,#5B3DD0_100%)] p-6 text-white shadow-[0_24px_50px_-20px_rgba(124,92,232,0.6)]">
            <span className="inline-block rounded-full bg-amber px-3 py-1 text-[10px] font-extrabold tracking-wide text-ink">
              {offer.badge}
            </span>

            <p className="mt-4 text-xs font-semibold text-white/70 line-through decoration-2">
              {offer.oldPrice}
            </p>
            <p className="mt-0.5 flex flex-wrap items-baseline gap-x-1.5">
              <span className="font-display text-4xl font-extrabold tracking-tight">{offer.price}</span>
              <span className="font-display text-lg font-bold">{offer.currency}</span>
              <span className="text-xs text-white/80">({offer.priceNote})</span>
            </p>

            <ul className="mt-5 space-y-2.5 border-t border-white/20 pt-5">
              {offer.includes.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[13px] leading-snug">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-white text-brand">
                    <Check className="h-3 w-3" strokeWidth={3} aria-hidden />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <a
              href={whatsappLink(siteData.messages.offer)}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3.5 text-sm font-bold text-brand-dark shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-ink hover:text-white hover:shadow-xl active:translate-y-0 active:scale-[0.98]"
            >
              {offer.cta}
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden
              />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
