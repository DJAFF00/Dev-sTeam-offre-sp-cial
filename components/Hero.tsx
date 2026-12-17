import { Star, Timer } from "lucide-react";
import Phone from "./Phone";
import MockGoogleCard from "./MockGoogleCard";
import MockWebsite from "./MockWebsite";
import { siteData } from "@/data/siteData";
import { whatsappLink } from "@/lib/whatsapp";

export default function Hero() {
  const { hero } = siteData;

  return (
    <div className="mx-auto max-w-[1240px] px-3 pt-3 md:px-5 md:pt-5">
      <section className="overflow-hidden rounded-[2rem] bg-[linear-gradient(120deg,#E3D9FF_0%,#F4EFFF_38%,#FFFFFF_58%,#FFE8D2_100%)] dark:bg-[linear-gradient(120deg,#2B2060_0%,#171231_42%,#0F0D1C_62%,#33231C_100%)]">
        <div className="px-5 pt-32 text-center md:pt-40">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber/40 bg-white/80 px-4 py-1.5 text-[11px] font-bold tracking-wide text-[#92600A] dark:bg-night-card/80 dark:text-amber">
            <span className="h-1.5 w-1.5 rounded-full bg-amber" aria-hidden />
            {hero.badge}
          </span>

          <h1 className="mx-auto mt-6 max-w-3xl font-display text-[2rem] font-bold leading-[1.12] tracking-tight text-ink dark:text-white sm:text-5xl">
            {hero.title}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-[15px] leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
            {hero.subtitle}
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={whatsappLink(siteData.messages.offer)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full rounded-full bg-brand px-7 py-4 text-base font-bold text-white shadow-[0_10px_24px_-10px_rgba(124,92,232,0.6)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-dark hover:shadow-lg active:translate-y-0 sm:w-auto"
            >
              {hero.primaryCta}
            </a>
            <a
              href="#realisations"
              className="w-full rounded-full border border-line dark:border-night-line bg-white px-7 py-4 text-base font-semibold text-ink dark:bg-night-card dark:text-white transition-all duration-200 hover:-translate-y-0.5 hover:border-ink dark:hover:border-white hover:shadow-md active:translate-y-0 sm:w-auto"
            >
              {hero.secondaryCta}
            </a>
          </div>
        </div>

        <div className="hero-visual relative mx-auto mt-12 max-w-[640px]">
          <div className="flex h-[300px] items-start justify-center overflow-hidden sm:h-[400px]">
            <Phone className="z-10 mt-10 w-[175px] sm:w-[235px]">
              <MockGoogleCard />
            </Phone>
            <Phone className="-ml-5 w-[175px] sm:-ml-6 sm:w-[235px]">
              <MockWebsite />
            </Phone>
          </div>

          <div className="absolute left-2 top-24 hidden items-center gap-3 rounded-2xl border border-line dark:border-night-line bg-white px-4 py-3 shadow-xl dark:bg-night-card sm:flex">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-amber/15">
              <Star className="h-4 w-4 text-amber" fill="currentColor" aria-hidden />
            </span>
            <span className="text-left">
              <span className="block font-display text-sm font-bold text-ink dark:text-white">5,0 sur Google</span>
              <span className="block text-[11px] text-slate-500 dark:text-slate-400">Avis clients vérifiés</span>
            </span>
          </div>

          <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-ink px-4 py-2.5 text-xs font-semibold text-white shadow-xl dark:bg-white dark:text-ink">
            <Timer className="h-4 w-4 text-brand-light dark:text-brand" aria-hidden />
            {hero.deliveryBadge}
          </div>
        </div>
      </section>
    </div>
  );
}
