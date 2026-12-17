"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

/** Bascule clair / sombre. Clair par défaut ; le mode sombre n est activé que si le visiteur le choisit (choix mémorisé). */
export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      /* stockage indisponible : on ignore */
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Passer en mode clair" : "Passer en mode sombre"}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-slate-600 transition-all duration-200 hover:-translate-y-0.5 hover:border-ink hover:text-ink dark:border-night-line dark:text-slate-300 dark:hover:border-white dark:hover:text-white"
    >
      {dark ? <Sun className="h-[18px] w-[18px]" aria-hidden /> : <Moon className="h-[18px] w-[18px]" aria-hidden />}
    </button>
  );
}
