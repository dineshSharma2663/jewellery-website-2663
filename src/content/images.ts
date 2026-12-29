import type { SiteImage } from "@/types";

/**
 * Every photograph on the site, in one place. Pages refer to images by key
 * (image: "banglesStack"), so replacing a photo here updates every page using it.
 *
 * Demo photos are from Unsplash (free licence, https://unsplash.com/license). For a real
 * store, put its own product photography in /public/images and use "/images/name.jpg".
 */

// Ask Unsplash's CDN for a 2400px JPEG rather than the original (often 5–10 MB);
// next/image then serves AVIF or WebP at the size each layout needs.
const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}?w=2400&q=80&fm=jpg&fit=max`;

const img = (id: string, alt: string): SiteImage => ({ src: unsplash(id), alt });

export const images = {
  // Bridal and portraits
  bridalRed: img("1610173827043-9db50e0d8ef9", "Bride in a red lehenga wearing a layered gold necklace, maang tikka and henna"),
  bridalGold: img("1600685890506-593fdf55949b", "Bride in red with an ornate gold choker, long necklace and nath"),
  bridalSmile: img("1760080839074-07e553b0565e", "Smiling bride in traditional attire with elaborate gold jewellery"),
  bridalVelvet: img("1759906766380-7a5849e6fb13", "Bride in a red velvet lehenga with a polki necklace and earrings"),
  portraitNath: img("1787831398033-d70495c1e8a4", "Woman wearing an ornate gold necklace, nose ring and bindi"),
  portraitGold: img("1751606615009-30f61ff1a510", "Woman in traditional Indian jewellery against a dark backdrop"),
  portraitMaroon: img("1795846029310-579baa8f755a", "Woman in a maroon velvet lehenga with a gold and green necklace"),
  portraitTikka: img("1760461805697-7aff3e93c5d9", "Woman wearing a maang tikka, jhumkas and a layered necklace"),

  // Sets and necklaces
  polkiSetWhite: img("1738754719555-05aca36707b1", "Polki necklace and earring set laid out on dark satin"),
  polkiSetLong: img("1738754712726-d126c15e206b", "Long polki rani haar with matching earrings"),
  emeraldMannequin: img("1722410180687-b05b50922362", "Gold necklace with green stones displayed on a mannequin"),
  pendantLong: img("1705326454924-f6777522b030", "Fine gold chain with a pendant on a white bust"),
  pendantDrop: img("1705326452390-3ecf6070595f", "Gold drop pendant necklace displayed with flowers"),
  templeNecklace: img("1601121141461-9d6647bca1ed", "Temple-style gold necklace with purple stones on black velvet"),
  rubyNecklace: img("1600862754152-80a263dd564f", "Gold necklace with ruby beads on a dark background"),
  layeredSet: img("1721807644561-9efcabee5c42", "Layered gold necklaces and earrings arranged on a table"),
  sketchSet: img("1777126413571-8ec9bf884245", "Gold jewellery set with green stones beside its design sketch"),
  emeraldDiamondSet: img("1777126413461-26387cfe5ce5", "Diamond necklace and earrings with green gemstones"),
  emeraldNeck: img("1744822220368-c380740bfc7f", "Emerald and diamond necklace worn at the neck"),
  rubyDiamondSet: img("1742627032795-1dfb552448ce", "Ruby and diamond necklace and earrings against black"),
  diamondNecklace: img("1721103418939-5112f0ccfac8", "Diamond necklace on deep blue velvet"),
  diamondMannequin: img("1744369382892-eb5b6a2fdc6f", "Diamond necklace displayed on a black bust"),
  pearlStrand: img("1654699991520-aaaf4dd2608b", "Close-up of a strand of pearls"),
  pearlBox: img("1515562141207-7a88fb7ce338", "Pearl necklace in an open jewellery box"),
  pearlDiamond: img("1640083239745-9bbd77a2097f", "Diamond pendant surrounded by pearls"),
  mangalsutra: img("1787520542687-e2647225dc8f", "Gold and black bead mangalsutra on a display stand"),

  // Chains
  chainsWhite: img("1611107683227-e9060eccd846", "Gold chains laid on a white surface"),
  chainCurb: img("1771734065116-61e16b353ded", "Heavy gold curb chain on black"),
  chainRope: img("1721807550979-6e662d370e92", "Gold chain coiled on a black background"),
  layeredChains: img("1780565336527-34922b59aa57", "Layered gold chains with a pendant worn over a black top"),
  mensChain: img("1762505465234-de8b802614d9", "Man wearing a gold chain and bracelet"),

  // Earrings
  jhumkaRow: img("1762686130435-897de4b26aac", "Rows of silver jhumka earrings hanging in a shop"),
  jhumkaPair: img("1714733831162-0a6e849141be", "Pair of gold and silver jhumka earrings"),
  emeraldEarrings: img("1792496834173-c7e748e1fb01", "Gold earrings with green stones and diamonds on a red display"),
  emeraldDrops: img("1783061425375-ffba0349a564", "Delicate gold drop earrings with green and white stones on satin"),
  diamondStudsGold: img("1787520309842-6a8e4b7cdd7f", "Two gold stud earrings with round diamonds on stone"),
  diamondStuds: img("1769151591224-2eee6793b885", "Hexagonal diamond stud earrings on white"),
  rubyDrops: img("1671642883395-0ab89c3ac890", "Ruby and pearl drop earrings on a wooden table"),
  sapphireEarrings: img("1535632066927-ab7c9ab60908", "Silver earrings set with blue gemstones"),

  // Bangles and bracelets
  banglesStack: img("1758995116383-f51775896add", "Stack of ornate gold bangles on a dark surface"),
  banglesVelvet: img("1728381031272-ba3f537feadd", "Pair of gold bangles on a velvet cushion"),
  kadaPair: img("1690175867343-2af70ea57537", "Pair of gold kadas resting on a wooden box"),
  banglesRuby: img("1611598935678-c88dca238fce", "Gold bangles studded with rubies and diamonds"),
  braceletWrist: img("1744472457504-f99a96ecbd3e", "Gold bracelet worn on the wrist"),
  silverBracelets: img("1761222101900-9c9e34fac2ce", "Two arms wearing delicate silver bracelets"),

  // Rings
  solitaire: img("1605100804763-247f67b3557e", "Diamond solitaire ring in a black box"),
  pinkStoneRing: img("1603561591411-07134e71a2a9", "Rose gold ring with a pink gemstone and diamond halo"),
  studdedRings: img("1543294001-f7cd5d7fb516", "Three gold rings studded with stones"),
  ringOnHand: img("1780250784120-c83d1bbbebe8", "Hand wearing a large rectangular diamond ring"),
  goldBand: img("1598560917807-1bae44bd2be8", "Plain gold ring on a white surface"),
  rubyRing: img("1761754642919-207d8dd8d1e2", "Ruby and diamond ring on blue silk"),
  emeraldRing: img("1623449567043-e0cad8ee793a", "Gold ring with a green stone"),
  signetRing: img("1705326455036-0fab8ecba04d", "Gold signet ring on a white surface"),

  // Silver
  anklets: img("1774978237834-237b7aa7bd6c", "Silver anklets displayed on mannequin feet"),
  payalHenna: img("1760163287823-8786a65fd269", "Feet with henna wearing a silver anklet"),
  silverBars: img("1720637595085-cd0b84ed67ad", "Stacked silver bars"),
  silverCoins: img("1769676391627-0e33d5ac8682", "Stacks of silver coins"),

  // Bullion
  goldBars: img("1610375461246-83df859d849d", "Stacked gold bullion bars"),
  goldBarsCoins: img("1624365169364-0640dd10e180", "Gold bars and coins with stamped markings"),
  goldCoin: img("1589180176337-503fed4bcfe0", "Single gold coin on a white surface"),
  moltenGold: img("1594896733292-9a77b5809c63", "Rippled surface of molten gold"),

  // Craft
  craftBench: img("1772442125267-7640b4b5f2fe", "Jeweller working at a bench"),
  craftHands: img("1715374033196-0ff662284a7e", "Hands shaping a piece of jewellery"),
  craftFlame: img("1624585179018-25699030cb8f", "Torch flame heating metal on a jeweller's block"),
  craftFiling: img("1598724168411-9ba1e003a7fe", "Jeweller filing a piece of silver"),
  craftSetting: img("1516652695352-6118f7cc1a07", "Jeweller holding a fine tool over a ring"),

  // Store
  showroom: img("1764512680324-048f158cab2b", "Modern jewellery showroom with glass display cases"),
  showroomShelves: img("1775021723698-b9afeaa084d1", "Showroom shelves with jewellery on display"),
  counter: img("1724986481830-4e7b781c2bd1", "Jewellery displayed on a store counter"),
} satisfies Record<string, SiteImage>;

export type ImageKey = keyof typeof images;

export const imageCredit = "Photography: Unsplash (demo images).";
