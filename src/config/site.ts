import type { Address, NavItem, OpeningHours } from "@/types";
import type { ThemeName } from "./themes";

/**
 * Everything specific to one jeweller lives here. Change these values to re-brand the
 * site; no component needs editing. All details below are fictional sample data.
 */
export const site = {
  /** Shows the demo banner and keeps search engines away. Set false for a real store. */
  isDemo: true,
  name: "Ratnavali Jewellers",
  shortName: "Ratnavali",
  tagline: "Fine jewellery · Karol Bagh, New Delhi",
  description:
    "Hallmarked gold, polki, diamond and silver jewellery in Karol Bagh, New Delhi. Bridal sets, everyday gold and bespoke designs made by our own karigars.",
  url: "https://ratnavali-demo.example",
  locale: "en_IN",
  establishedYear: 1978,
  copyrightYear: 2026,
  /** Default colour theme, a key of src/config/themes.ts. */
  theme: "kundan" satisfies ThemeName as ThemeName,
  contact: {
    phone: "+911100000001",
    phoneDisplay: "+91 11 0000 0001",
    whatsapp: "911100000001",
    whatsappMessage: "Hello, I'd like to know more about your jewellery.",
    email: "hello@ratnavali-demo.example",
    address: {
      line1: "Sample Showroom, Ground Floor",
      line2: "Ajmal Khan Road",
      locality: "Karol Bagh",
      city: "New Delhi",
      region: "Delhi",
      postalCode: "110005",
      country: "IN",
    } satisfies Address,
    hours: [
      { days: "Tuesday to Sunday", hours: "11:00 am – 8:30 pm" },
      { days: "Monday", hours: "Closed" },
    ] satisfies OpeningHours[],
    /** Paste a Google Maps embed URL to show a map on the visit page. */
    mapEmbedUrl: "",
  },
  registration: {
    bisLicence: "BIS licence HM/C-0000000000 (sample)",
    gstin: "07XXXXX0000X0XX (sample)",
    note: "Licence and registration numbers shown are placeholders for a fictional demo store.",
  },
  social: [
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "YouTube", href: "https://www.youtube.com/" },
  ],
  features: {
    showTestimonials: true,
    showWhatsApp: true,
    /** Theme swatches in the header, for showing options to a client. Dark mode stays on regardless. */
    themeSwitcher: true,
  },
  seo: {
    keywords: [
      "jewellers in Karol Bagh",
      "gold jewellery Delhi",
      "bridal jewellery Delhi",
      "polki kundan jewellery",
      "diamond jewellery Delhi",
      "silver jewellery Delhi",
      "hallmarked gold Delhi",
    ],
  },
} as const;

export const mainNav: NavItem[] = [
  { label: "Collections", href: "/collections" },
  { label: "Bridal", href: "/collections/bridal" },
  { label: "Gold rates", href: "/rates" },
  { label: "Offers", href: "/offers" },
  { label: "Our craft", href: "/about" },
  { label: "Visit us", href: "/visit" },
];
