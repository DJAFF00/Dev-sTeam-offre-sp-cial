import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/whatsapp";

/** Bouton WhatsApp flottant, visible uniquement sur mobile. */
export default function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Écrire à Dev's Team sur WhatsApp"
      className="fixed bottom-4 right-4 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-brand text-white shadow-lg ring-4 ring-white/80 dark:ring-night md:hidden"
    >
      <MessageCircle className="h-6 w-6" aria-hidden />
    </a>
  );
}
