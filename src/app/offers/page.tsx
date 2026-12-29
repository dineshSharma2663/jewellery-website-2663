import { OfferCard } from "@/components/sections/OfferCard";
import { PageHero } from "@/components/sections/PageHero";
import { VisitCta } from "@/components/sections/VisitCta";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { offers } from "@/content/offers";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Offers, deals and gold exchange",
  description: "Making charge offers on bridal sets, old gold exchange at the day's rate, diamond and silver gifting offers. Clear terms and end dates.",
  path: "/offers",
});

export default function OffersPage() {
  return (
    <>
      <PageHero
        title="Offers and exchange"
        lead="Every offer has a real end date and its terms on the card. These are samples for the demo; a store would list only the offers it is running."
      />
      <section className="pb-24 pt-10">
        <Container>
          <ul className="grid gap-6 md:grid-cols-2">
            {offers.map((o, i) => (
              <Reveal as="li" key={o.slug} delay={(i % 2) * 0.07}>
                <OfferCard offer={o} sizes="(min-width: 768px) 46vw, 100vw" showTerms />
              </Reveal>
            ))}
          </ul>
          <p className="mt-12 max-w-[72ch] text-[0.88rem] text-muted">
            Offers apply only as described and cannot be combined unless stated. Gold value is always charged at the day&rsquo;s rate. Ask at the counter for the full terms before you buy.
          </p>
        </Container>
      </section>
      <VisitCta />
    </>
  );
}
