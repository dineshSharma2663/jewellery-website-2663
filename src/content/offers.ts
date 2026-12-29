import type { Offer } from "@/types";

/**
 * Sample offers to show the layout. A real store should publish only offers it runs,
 * with complete terms, and remove expired ones. No countdown timers or false urgency.
 */
const o = (offer: Omit<Offer, "isSample">): Offer => ({ ...offer, isSample: true });

export const offers: Offer[] = [
  o({
    slug: "bridal-making",
    title: "Up to 20% off making charges on bridal sets",
    summary: "On bridal and polki sets above 50 g, booked during the wedding season.",
    image: "bridalSmile",
    validTill: "2027-01-31",
    appliesTo: "Bridal, polki and kundan sets",
    terms: ["Applies to making charges only, not to metal or stone value.", "Sets above 50 g net gold weight.", "Not combined with other offers."],
  }),
  o({
    slug: "old-gold-exchange",
    title: "Exchange your old gold at the day's rate",
    summary: "We test purity in front of you on our XRF machine and credit the full value of the fine gold.",
    image: "moltenGold",
    validTill: "2027-03-31",
    appliesTo: "Any gold jewellery, from any jeweller",
    terms: ["Value is based on tested purity and the day's rate.", "Exchange value must be used towards a new purchase.", "ID and a declaration of ownership are required."],
  }),
  o({
    slug: "diamond-value",
    title: "10% off the diamond value of certified pieces",
    summary: "On solitaires, studs and necklaces with an IGI or GIA certificate.",
    image: "solitaire",
    validTill: "2027-01-15",
    appliesTo: "Certified diamond jewellery",
    terms: ["Discount applies to diamond value only.", "Certificate is handed over with the piece.", "Not valid on loose stones."],
  }),
  o({
    slug: "silver-gifting",
    title: "No making charges on silver coins",
    summary: "On 999 silver coins of 10 g and above, for festive gifting.",
    image: "silverCoins",
    validTill: "2027-02-28",
    appliesTo: "Silver coins, 10 g and above",
    terms: ["Silver value is charged at the day's rate.", "Up to 10 coins per customer.", "GST applies as usual."],
  }),
];
