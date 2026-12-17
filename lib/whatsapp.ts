import { siteData } from "@/data/siteData";

/** Construit un lien WhatsApp avec message pré-rempli. */
export function whatsappLink(message: string = siteData.messages.general): string {
  return `https://wa.me/${siteData.whatsapp.number}?text=${encodeURIComponent(message)}`;
}
