# Design notes

## Direction

The site should feel like a quiet, well-lit showroom, not a festive sale poster:

- Warm ivory, or a deep near-black in dark mode, so gold reads as gold.
- One metal accent per theme.
- Generous space and large photographs.
- A single signature shape: the **jharokha**, the cusped Mughal window arch found on old Delhi havelis.

## Signature motif: the jharokha arch

- `src/components/art/jharokha.ts` builds the arch from geometry instead of a hand-drawn path. It uses a 400 × 500 box with four cusps on each side meeting at a point. The same path is used:
  - as a CSS mask on photos (`ArchFrame`);
  - as a thin metal outline that draws itself in on the hero;
  - in the logo (`ArchMark`).
- The shop-by-ornament rail uses a simpler round-topped arch, so the full cusped arch stays special.
- Use the arch once or twice per page at most.

## Type

- **Cormorant Garamond** for headings and prices.
  - Light weights, tight leading at display sizes.
  - Prices use lining, tabular figures (the `.tabular` class) so ranges line up.
- **Jost** for body text and interface text.
  - A geometric sans with a slight Art Deco feel, which suits jewellery.
- Sentence case everywhere. There are no all-caps eyebrow labels.
- The scale (`text-display`, `text-h1`…`text-h3`, `text-lead`) uses `clamp()` so it scales smoothly from phone to desktop.

## Colour

Each theme defines the same 11 tokens (see `ThemeTokens` in `src/types`):

- **Text:** `ink`, `muted`.
- **Backgrounds:** `bg`, `surface`, `raised`.
- **Accent:** `metal`, `metalStrong`, `onMetal`.
- **Dark feature bands** (rate board, footer, bridal): `feature`, `onFeature`, `featureMetal`.

Tailwind reads them through `@theme inline` in `globals.css`. Components never use raw colours, so switching theme or mode changes the whole site at once. The danger colour (form errors) is a token too, with its own dark-mode value.

Every theme in both light and dark has been checked for WCAG AA contrast. `featureMetal` exists because in Ruby light the ruby accent was too dark on the feature band (2.3:1), so the band uses a lighter rose instead.

Dark mode is set with `data-mode` on `<html>`, not with `prefers-color-scheme`. That way Auto, Light and Dark all work, and the choice survives a reload. Avoid Tailwind's `dark:` variant in this project: it follows the device setting, not the visitor's choice.

## Motion

Motion uses `motion/react` and comes in a few types:

- **Reveal:** fade and rise as sections enter.
- **Scroll-linked parallax:** on the hero arch and the bridal band.
- **The craft story:** a sticky photo that crossfades as each step scrolls past, with a thin progress thread.
- **Layout animation:** when the product grid filters.
- **The `.sheen`:** a slow light sweep across the hero headline.

All of it is turned off or reduced under `prefers-reduced-motion` (`MotionProvider` sets `reducedMotion="user"`, and the CSS sheen stops).

## Images

- Every photo has meaningful alt text in `src/content/images.ts`.
- Every `next/image` call has a `sizes` value that matches its layout, so phones never download desktop-sized files.
- Only the hero image is preloaded.
- Product cards use a 4:5 portrait crop, and collection tiles are cropped to fill their grid cells.

## Prices and honesty

- Rates and estimates are always ranges, and are labelled "indicative" with their date.
- Product pages show the full breakup (metal, making, stones, GST) rather than one number.
- Offers show their end date and terms up front.
- Anything made up is marked as a sample.
