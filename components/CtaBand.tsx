import { ArrowRight } from "lucide-react";
import { siteData } from "@/data/siteData";
import { whatsappLink } from "@/lib/whatsapp";

export default function CtaBand() {
  const { ctaBand } = siteData;

  return (
    <div className="mx-auto max-w-[1240px] px-3 md:px-5">
      <section className="rounded-[2rem] bg-[linear-gradient(135deg,#8E73F2_0%,#6240D4_100%)] px-6 py-14 text-center md:py-20">
        <h2 className="mx-auto max-w-2xl font-display text-3xl font-bold leading-tight tracking-tight text-white md:text-4xl">
          {ctaBand.title}
        </h2>
        <p className="mx-auto mt-4 max-w-md text-[15px] leading-relaxed text-white/85">{ctaBand.text}</p>
        <a
          href={whatsappLink(siteData.messages.general)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-3 rounded-full bg-ink py-2.5 pl-7 pr-2.5 text-base font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-800 hover:shadow-xl active:translate-y-0"
        >
          {ctaBand.button}
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-ink">
            <ArrowRight className="h-4 w-4" aria-hidden />
          </span>
        </a>
      </section>
    </div>
  );
}
