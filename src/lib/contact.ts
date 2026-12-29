import { site } from "@/config/site";

/** Contact links derived from config, so a phone number is defined in one place. */
export const contactLinks = {
  tel: `tel:${site.contact.phone}`,
  mailto: `mailto:${site.contact.email}`,
  whatsapp: `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(site.contact.whatsappMessage)}`,
  whatsappFor(topic: string) {
    const text = `Hello, I'd like to know more about ${topic}.`;
    return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(text)}`;
  },
};

export function formatAddress(separator = ", "): string {
  const a = site.contact.address;
  return [a.line1, a.line2, a.locality, `${a.city} ${a.postalCode}`].filter(Boolean).join(separator);
}
