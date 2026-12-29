import type { CraftStep, Testimonial, TrustPoint } from "@/types";

export const craftSteps: CraftStep[] = [
  { title: "Design", body: "Every commission starts with a pencil sketch drawn with you at the counter, then a wax or 3D model you can hold before any gold is cut.", image: "sketchSet" },
  { title: "Melting and casting", body: "Gold is weighed, alloyed to the exact purity and melted. You can ask to see the melt for a bespoke piece.", image: "craftFlame" },
  { title: "Shaping by hand", body: "Our karigars file, chase and solder each piece at the bench. A bridal set passes through four or five pairs of hands.", image: "craftHands" },
  { title: "Setting stones", body: "Polki is set in pure gold foil the traditional way; diamonds are set under magnification and checked prong by prong.", image: "craftSetting" },
  { title: "Hallmarking", body: "Every gold piece goes to a BIS assaying centre and comes back with its purity mark and a unique six-character HUID.", image: "craftBench" },
];

export const trustPoints: TrustPoint[] = [
  { title: "BIS hallmark and HUID on every gold piece", body: "Check any HUID yourself in the government's BIS Care app before you pay." },
  { title: "A price breakup on every bill", body: "Metal weight, the day's rate, making charge, stones and GST, each on its own line." },
  { title: "Certified diamonds", body: "Major stones come with an independent IGI or GIA certificate." },
  { title: "Exchange and buyback", body: "Our own pieces are exchanged at full metal value, tested in front of you." },
  { title: "Free cleaning for life", body: "Bring any piece back for cleaning, polishing and a check of its settings." },
  { title: "Made in our workshop", body: "Most of what you see is made by our own karigars, a short walk from the showroom." },
];

export const testimonials: Testimonial[] = [
  { quote: "They sketched my mother's old haar into a new set for my wedding and showed us the weight at every step.", name: "Sample customer", context: "Bridal commission", isSample: true },
  { quote: "The bill showed the rate, making charge and HUID for each piece. That is why we keep coming back.", name: "Sample customer", context: "Diwali purchase", isSample: true },
  { quote: "Exchanged old gold and the purity test happened right in front of us. No surprises.", name: "Sample customer", context: "Old gold exchange", isSample: true },
];

export const story = {
  intro:
    "Ratnavali began in 1978 as a two-bench workshop off Ajmal Khan Road. Three generations later, we still make most of what we sell, still weigh every piece in front of you, and still believe jewellery should outlast the occasion it was bought for.",
  values: [
    { title: "Weighed in front of you", body: "Gross weight, net weight and stone weight are shown on the scale before you decide." },
    { title: "Made to be handed down", body: "Settings are checked for wear and repaired for free, so a piece lasts a lifetime." },
    { title: "No pressure", body: "Take your time, take a photo, come back with family. We will hold a piece for 48 hours." },
  ],
};
