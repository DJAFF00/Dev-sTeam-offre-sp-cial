"use client";

import { useState } from "react";
import { ArrowRight, Menu, X } from "lucide-react";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";
import { siteData } from "@/data/siteData";
import { whatsappLink } from "@/lib/whatsapp";

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    /* Hauteur nulle : la barre flotte au-dessus du dégradé du hero et reste collée en haut au défilement. */
    <header className="sticky top-0 z-40 h-0">
      <div className="mx-auto max-w-[1240px] px-3 md:px-5">
        <div className="mx-4 mt-6 rounded-2xl border border-line dark:border-night-line bg-white/95 dark:bg-night-card/95 shadow-[0_8px_30px_-12px_rgba(15,23,42,0.2)] backdrop-blur md:mx-10 md:mt-8">
          <div className="flex h-14 items-center justify-between pl-4 pr-2 md:h-16 md:pl-6">
            <a href="#" aria-label="Accueil Dev's Team" onClick={close}>
              <Logo />
            </a>

            <nav className="hidden items-center gap-8 md:flex" aria-label="Navigation principale">
              {siteData.nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-slate-600 dark:text-slate-300 transition-colors hover:text-ink dark:hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <ThemeToggle />
              <a
                href={whatsappLink(siteData.messages.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden items-center gap-2 rounded-full bg-ink py-2 pl-5 pr-2 text-sm font-semibold text-white dark:bg-white dark:text-ink dark:hover:bg-slate-200 transition-all duration-200 hover:-translate-y-0.5 hover:bg-slate-800 hover:shadow-lg sm:inline-flex"
              >
                Lancer mon projet
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-ink dark:bg-ink dark:text-white">
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </span>
              </a>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line dark:border-night-line md:hidden"
              >
                {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {open && (
            <nav id="mobile-menu" className="border-t border-line dark:border-night-line px-4 pb-4 md:hidden" aria-label="Menu mobile">
              {siteData.nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={close}
                  className="block border-b border-line dark:border-night-line py-3.5 text-base font-medium text-body dark:text-slate-200"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={whatsappLink(siteData.messages.general)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={close}
                className="mt-4 block rounded-full bg-brand px-4 py-3.5 text-center text-base font-semibold text-white"
              >
                Lancer mon projet
              </a>
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}
