# Ratnavali Jewellers: demo website

A demo website for a fictional jewellery store in Karol Bagh, New Delhi. The store name, products, prices, offers, reviews, licence numbers and contact details are all samples. Every page shows a banner saying so.

Built with Next.js 16 (App Router, Cache Components), React 19, Tailwind CSS 4 and motion.

```bash
npm install
npm run dev        # http://localhost:3000 (add -- --port 3001 to change the port)
npm run build && npm start
```

## Pages

| Route | What it is |
|---|---|
| `/` | Home: hero, today's rate board, collections, shop by ornament, bridal, featured pieces, craft story, offers, trust, reviews, visit |
| `/collections` and `/collections/[slug]` | Collections, plus `all`. Filter by ornament (`?type=earrings`), metal, and sort by estimated price |
| `/jewellery/[slug]` | A piece with its estimated price breakup (metal, making, stones, GST) and a "Book to try this on" link |
| `/rates` | The indicative gold and silver rate range, a price calculator, and how to read a jewellery bill |
| `/offers` | Sample offers, each with an end date and terms |
| `/about` | Story, craft steps and values |
| `/visit` | Address, hours and a booking form (store or video call) |
| `/privacy` | Privacy notice |

## Changing things for a real store

Nearly everything a store owner would change lives in `src/config` and `src/content`:

| File | Change it to |
|---|---|
| `src/config/site.ts` | Name, address, phone, WhatsApp, hours, BIS licence, GSTIN, map link, feature switches (`themeSwitcher`, `showTestimonials`, `showWhatsApp`), menu |
| `src/config/rates.ts` | Today's rate range per gram for each purity, and the date. **Update it daily**, or swap in a live provider (see below) |
| `src/config/themes.ts` | Colour themes. `theme` in site.ts picks the starting one |
| `src/content/products.ts` | Pieces: weight, purity, making charge %, stone value, photo. Prices are worked out from the rate range, never typed in |
| `src/content/collections.ts`, `ornaments.ts` | Collections and ornament types |
| `src/content/offers.ts` | Offers with end dates and terms |
| `src/content/images.ts` | Every photo with its alt text, in one place |
| `src/content/story.ts` | Craft steps, trust points, reviews |

### Rates

Prices are always shown as a **range**, never as a quote. The rate range in `src/config/rates.ts` was set on 28 December 2026 from public Delhi rates. On that day:

- 24 karat gold was about ₹1,26,100 to ₹1,28,350 per 10 g;
- 22 karat gold was about ₹1,15,600 to ₹1,18,150 per 10 g;
- silver was about ₹1,48,800 to ₹1,65,100 per kg.

Pages read rates through the `RatesProvider` interface in `src/features/rates/provider.ts`. To show live rates, write a provider that fetches from your rate feed, then export it as `ratesProvider`. No page needs to change.

Price estimates are worked out in `src/features/rates/pricing.ts`:

- **Metal value:** weight × the rate for the piece's purity.
- **Making charge:** a percentage of the metal value.
- **Stones:** the stone value.
- **GST:** 3% on all of the above.

### Booking form

`src/features/appointment/server/repository.ts` is a mock. It checks the request and returns a reference such as `RV-DEMO-0001`, but it stores and sends nothing. Replace it with email, WhatsApp Business, a CRM or a database. The form and the API route stay as they are.

## Themes and dark mode

There are five colour themes: Kundan gold (the default), Rose polki, Emerald jadau, Pearl silver and Ruby meena. Each has a light and a dark version, and visitors can also choose Auto, which follows their device. The choice is saved in the browser and applied before the page first paints, so there is no flash.

Every theme and mode passes WCAG AA contrast for body text, muted text, buttons and the dark feature bands. To lock the site to one theme, set `features.themeSwitcher` to `false`. The light/dark/auto control stays.

## Photos

The photos are free-to-use pictures from [Unsplash](https://unsplash.com). They are requested at 2400 px wide (`fit=max`), and next/image then serves AVIF or WebP at the size each screen needs, using `sizes` on every image. Replace them with the store's own photos before launch, especially the product shots, so customers see the real pieces.

## Structure

```
src/
  app/            routes, metadata, sitemap, robots, OG image
  components/
    art/          jharokha arch geometry, ArchFrame, ArchMark
    layout/       header, footer, demo banner, mobile action bar
    sections/     page sections (one job each)
    ui/           buttons, headings, theme control, motion helpers
  config/         site, rates, themes
  content/        products, collections, ornaments, offers, story, images
  features/
    catalog/      queries and the filterable grid
    rates/        purity facts, rate provider, pricing, calculator
    appointment/  types, validation, gateway, mock repository, form
  hooks/ lib/ types/
```

How the code follows SOLID principles:

- **Single responsibility:** each module does one job.
  - Pricing maths knows nothing about React.
  - Sections only lay out content.
  - Content files hold no logic.
- **Open/closed:**
  - Add a theme, a product, an offer or a collection by adding data.
  - Add a new rate source by writing a new provider.
- **Dependency inversion:**
  - Pages depend on `RatesProvider`, not on a fixed rate table.
  - The form depends on an appointment gateway, not on a particular backend.

See `DESIGN.md` for the visual system.
# jewellery-website-2663
