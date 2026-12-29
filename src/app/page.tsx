import { BridalFeature } from "@/components/sections/BridalFeature";
import { CollectionsMosaic } from "@/components/sections/CollectionsMosaic";
import { CraftScroll } from "@/components/sections/CraftScroll";
import { FeaturedPieces } from "@/components/sections/FeaturedPieces";
import { Hero } from "@/components/sections/Hero";
import { OffersPreview } from "@/components/sections/OffersPreview";
import { OrnamentRail } from "@/components/sections/OrnamentRail";
import { RateBoard } from "@/components/sections/RateBoard";
import { Testimonials } from "@/components/sections/Testimonials";
import { TrustGrid } from "@/components/sections/TrustGrid";
import { VisitCta } from "@/components/sections/VisitCta";
import { offers } from "@/content/offers";
import { craftSteps, testimonials, trustPoints } from "@/content/story";
import { site } from "@/config/site";
import { getCollections, getFeatured } from "@/features/catalog/queries";
import { ratesProvider } from "@/features/rates/provider";

export default async function HomePage() {
  const rates = await ratesProvider.getRates();
  return (
    <>
      <Hero rates={rates} />
      <RateBoard rates={rates} />
      <CollectionsMosaic collections={getCollections()} />
      <OrnamentRail />
      <BridalFeature />
      <FeaturedPieces products={getFeatured()} rates={rates} />
      <CraftScroll steps={craftSteps} />
      <OffersPreview offers={offers} />
      <TrustGrid points={trustPoints} />
      {site.features.showTestimonials ? <Testimonials items={testimonials} /> : null}
      <VisitCta />
    </>
  );
}
