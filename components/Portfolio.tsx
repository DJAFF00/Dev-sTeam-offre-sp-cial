"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import SafeImage from "./SafeImage";
import { siteData, type PortfolioProject } from "@/data/siteData";

type FilterId = "all" | "pack" | "site";

function PackCard({ project }: { project: PortfolioProject }) {
  const [google, site] = project.images;
  return (
    <article className="overflow-hidden rounded-3xl border border-line dark:border-night-line bg-white dark:bg-night-card">
      <div className="grid gap-3 bg-slate-50 p-3 dark:bg-night md:grid-cols-[0.8fr_1.2fr] md:p-4">
        <div>
          <p className="mb-2 px-1 text-xs font-semibold text-slate-500 dark:text-slate-400">Fiche Google Maps validée</p>
          <SafeImage
            src={google}
            alt={`Fiche Google Maps de ${project.name}`}
            fallbackLabel="Capture fiche Google (nova-google.jpg)"
            className="aspect-[4/5] w-full rounded-2xl border border-line dark:border-night-line object-cover object-top"
          />
        </div>
        <div className="flex flex-col">
          <p className="mb-2 px-1 text-xs font-semibold text-slate-500 dark:text-slate-400">Site web</p>
          <SafeImage
            src={site}
            alt={`Site web de ${project.name}`}
            fallbackLabel="Capture du site (nova-site.jpg)"
            className="aspect-[16/11] w-full flex-1 rounded-2xl border border-line dark:border-night-line object-cover object-top"
          />
        </div>
      </div>

      <div className="p-6 md:p-8">
        <span className="rounded-full bg-brand/10 px-3 py-1 dark:bg-brand/25 text-xs font-bold text-brand-dark dark:text-brand-light">
          Pack Complet
        </span>
        <h3 className="mt-4 font-display text-2xl font-bold text-ink dark:text-white">{project.name}</h3>
        <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{project.sector}</p>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">{project.description}</p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          {project.links.map((link, i) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`rounded-full px-6 py-3 text-center text-sm font-semibold transition-colors ${
                i === 0
                  ? "bg-ink text-white hover:bg-slate-800 dark:bg-white dark:text-ink dark:hover:bg-slate-200"
                  : "border border-line dark:border-night-line text-ink dark:text-white hover:border-ink dark:hover:border-white"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}

function SiteCard({ project }: { project: PortfolioProject }) {
  const link = project.links[0];
  return (
    <article className="flex flex-col overflow-hidden rounded-3xl border border-line dark:border-night-line bg-white dark:bg-night-card">
      <div className="bg-slate-50 p-3 dark:bg-night">
        <SafeImage
          src={project.images[0]}
          alt={`Capture du site ${project.name}`}
          fallbackLabel={`Capture du site : ${project.images[0].replace("/images/", "")}`}
          className="aspect-[16/10] w-full rounded-2xl border border-line dark:border-night-line object-cover object-top"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">{project.sector}</p>
        <h3 className="mt-1 font-display text-lg font-bold text-ink dark:text-white">{project.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{project.description}</p>
        {link && (
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center justify-center gap-1.5 rounded-full border border-line dark:border-night-line px-4 py-2.5 text-sm font-semibold text-ink dark:text-white transition-colors hover:border-ink dark:hover:border-white"
          >
            {link.label.replace(" ↗", "")}
            <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
        )}
      </div>
    </article>
  );
}

export default function Portfolio() {
  const [filter, setFilter] = useState<FilterId>("all");
  const { portfolio } = siteData;

  const visible = portfolio.projects.filter((p) => filter === "all" || p.category === filter);
  const packs = visible.filter((p) => p.category === "pack");
  const sites = visible.filter((p) => p.category === "site");

  return (
    <div className="mx-auto max-w-[1240px] px-3 md:px-5">
      <section id="realisations" className="rounded-[2rem] bg-[linear-gradient(180deg,#F1ECFF_0%,#FFF4E8_100%)] dark:bg-[linear-gradient(180deg,#171331_0%,#120F24_100%)]">
        <div className="mx-auto max-w-[1100px] px-4 py-16 md:px-8 md:py-24">
          <div className="text-center">
            <h2 className="mx-auto max-w-2xl font-display text-3xl font-bold leading-tight tracking-tight text-ink dark:text-white md:text-4xl">
              {portfolio.title}
            </h2>
            <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">{portfolio.subtitle}</p>
          </div>

          <div
            className="mt-8 flex flex-wrap justify-center gap-2"
            role="group"
            aria-label="Filtrer les réalisations"
          >
            {portfolio.filters.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(f.id as FilterId)}
                  className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors ${
                    active
                      ? "border-ink bg-ink text-white dark:border-brand dark:bg-brand"
                      : "border-line dark:border-night-line bg-white text-slate-600 dark:bg-night-card dark:text-slate-300 hover:border-ink dark:hover:border-white"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          <div className="mt-10 space-y-5">
            {packs.map((p) => (
              <PackCard key={p.id} project={p} />
            ))}
            {sites.length > 0 && (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {sites.map((p) => (
                  <SiteCard key={p.id} project={p} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
