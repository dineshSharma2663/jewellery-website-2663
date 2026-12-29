import Image from "next/image";
import { SampleTag } from "@/components/ui/SampleTag";
import { formatDate } from "@/lib/format";
import { getImage } from "@/lib/images";
import type { Offer } from "@/types";

/** An offer with its terms in plain view: what it applies to, until when, and the fine print. */
export function OfferCard({ offer, sizes, showTerms = false }: { offer: Offer; sizes: string; showTerms?: boolean }) {
  const image = getImage(offer.image);
  return (
    <article id={offer.slug} className="flex h-full scroll-mt-28 flex-col overflow-hidden rounded-[4px] border border-line bg-raised">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image src={image.src} alt={image.alt} fill sizes={sizes} className="object-cover" />
        <SampleTag label="Sample offer" className="absolute left-3 top-3 border-transparent bg-bg/90 text-ink opacity-100" />
      </div>
      <div className="flex flex-1 flex-col p-6 lg:p-7">
        <h3 className="font-display text-[1.65rem] leading-tight">{offer.title}</h3>
        <p className="mt-3 text-muted">{offer.summary}</p>
        <dl className="mt-5 grid gap-1 text-[0.88rem]">
          <div className="flex gap-2"><dt className="text-muted">On</dt><dd>{offer.appliesTo}</dd></div>
          <div className="flex gap-2"><dt className="text-muted">Until</dt><dd className="tabular">{formatDate(offer.validTill)}</dd></div>
        </dl>
        {showTerms ? (
          <details className="group mt-5 border-t border-line pt-4">
            <summary className="cursor-pointer list-none text-[0.9rem] font-medium text-metal-strong [&::-webkit-details-marker]:hidden">
              <span className="group-open:hidden">Show terms</span>
              <span className="hidden group-open:inline">Hide terms</span>
            </summary>
            <ul className="mt-3 grid gap-2 text-[0.88rem] text-muted">
              {offer.terms.map((t) => (
                <li key={t} className="flex gap-2.5"><span aria-hidden="true" className="mt-[0.75em] h-px w-3 shrink-0 bg-metal" />{t}</li>
              ))}
            </ul>
          </details>
        ) : null}
      </div>
    </article>
  );
}
