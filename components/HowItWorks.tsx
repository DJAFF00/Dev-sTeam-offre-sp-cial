import { ChevronDown } from "lucide-react";
import { siteData } from "@/data/siteData";

export default function HowItWorks() {
  const { howItWorks, faq } = siteData;

  return (
    <section className="mx-auto max-w-[1100px] px-5 py-20 md:py-28">
      <h2 className="text-center font-display text-3xl font-bold tracking-tight text-ink dark:text-white md:text-4xl">
        {howItWorks.title}
      </h2>

      <ol className="mt-12 grid gap-4 md:grid-cols-3">
        {howItWorks.steps.map((step, i) => (
          <li key={step.title} className="rounded-3xl bg-tint dark:bg-night-card p-6">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand font-display text-sm font-bold text-white">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-5 font-display text-lg font-bold leading-snug text-ink dark:text-white">{step.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{step.text}</p>
          </li>
        ))}
      </ol>

      <div className="mx-auto mt-20 max-w-3xl">
        <h2 className="text-center font-display text-2xl font-bold tracking-tight text-ink dark:text-white md:text-3xl">
          {faq.title}
        </h2>
        <div className="mt-8 space-y-3">
          {faq.items.map((item) => (
            <details key={item.question} className="group rounded-2xl bg-tint dark:bg-night-card px-5 py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-ink dark:text-white [&::-webkit-details-marker]:hidden">
                {item.question}
                <ChevronDown
                  className="h-5 w-5 shrink-0 text-slate-400 transition-transform group-open:rotate-180"
                  aria-hidden
                />
              </summary>
              <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
