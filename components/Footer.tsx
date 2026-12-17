import { MapPin, MessageCircle } from "lucide-react";
import Logo from "./Logo";
import { siteData } from "@/data/siteData";
import { whatsappLink } from "@/lib/whatsapp";

export default function Footer() {
  const { brand, whatsapp, footer, nav } = siteData;

  return (
    <footer className="mt-20 rounded-t-[2rem] bg-ink dark:bg-night-card text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm leading-relaxed">{footer.description}</p>
        </div>

        <div>
          <p className="font-display text-sm font-bold text-white">Liens rapides</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="transition-colors hover:text-white">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-display text-sm font-bold text-white">Contact</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-brand-light" aria-hidden /> {brand.location}
            </li>
            <li>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 transition-colors hover:text-white"
              >
                <MessageCircle className="h-4 w-4 text-brand-light" aria-hidden /> WhatsApp {whatsapp.display}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-5 py-5 text-xs text-slate-400">
          © {brand.year} {brand.name}
        </p>
      </div>
    </footer>
  );
}
