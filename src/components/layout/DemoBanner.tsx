import { site } from "@/config/site";

export function DemoBanner() {
  if (!site.isDemo) return null;
  return (
    <div className="bg-feature px-4 py-2 text-center text-[0.8rem] text-feature-muted">
      Demonstration website. {site.name} is a fictional store; products, prices, offers and reviews are samples.
    </div>
  );
}
