import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";
import { products } from "@/content/products";
import { site } from "@/config/site";
import { AppointmentForm } from "@/features/appointment/AppointmentForm";
import { contactLinks, formatAddress } from "@/lib/contact";
import { pageMetadata } from "@/lib/seo";
import { images } from "@/content/images";

export const metadata = pageMetadata({
  title: "Visit the showroom",
  description: "Book a showroom visit or a video call in Karol Bagh, New Delhi. Bridal consultations, custom designs and old gold exchange.",
  path: "/visit",
});

const productNames = Object.fromEntries(products.map((p) => [p.slug, p.name]));

export default function VisitPage() {
  return (
    <>
      <PageHero title="Visit us" lead="Book a time and we'll have your pieces ready. Prefer to stay home? We can show you everything on a video call." image={images.showroomShelves} />
      <section className="py-20 lg:py-28">
        <Container className="grid gap-16 lg:grid-cols-12">
          <div id="appointment" className="scroll-mt-28 lg:col-span-7">
            <h2 className="text-h2">Book a visit</h2>
            <p className="mt-4 max-w-[48ch] text-muted">We&rsquo;ll call to confirm within a few hours, during opening times.</p>
            <div className="mt-10">
              <AppointmentForm productNames={productNames} />
            </div>
          </div>
          <aside className="lg:col-span-4 lg:col-start-9">
            <div className="grid gap-8 lg:sticky lg:top-[calc(var(--header-h)+2rem)]">
              <div>
                <h2 className="font-display text-[1.8rem]">Showroom</h2>
                <address className="mt-3 grid gap-1 not-italic text-muted">
                  <span>{formatAddress(", ")}</span>
                </address>
              </div>
              <div>
                <h2 className="font-display text-[1.8rem]">Opening hours</h2>
                <dl className="mt-3 grid gap-1 text-muted">
                  {site.contact.hours.map((h) => (
                    <div key={h.days} className="flex justify-between gap-6"><dt>{h.days}</dt><dd className="tabular">{h.hours}</dd></div>
                  ))}
                </dl>
              </div>
              <div>
                <h2 className="font-display text-[1.8rem]">Call or write</h2>
                <ul className="mt-3 grid gap-1">
                  <li><a href={contactLinks.tel} className="tabular underline decoration-metal underline-offset-4">{site.contact.phoneDisplay}</a></li>
                  {site.features.showWhatsApp ? <li><a href={contactLinks.whatsapp} target="_blank" rel="noopener noreferrer" className="underline decoration-metal underline-offset-4">WhatsApp</a></li> : null}
                  <li><a href={contactLinks.mailto} className="underline decoration-metal underline-offset-4">{site.contact.email}</a></li>
                </ul>
              </div>
              {site.contact.mapEmbedUrl ? (
                <iframe title="Map to the showroom" src={site.contact.mapEmbedUrl} loading="lazy" className="aspect-[4/3] w-full rounded-[3px] border border-line" />
              ) : (
                <p className="rounded-[3px] border border-dashed border-line p-5 text-[0.88rem] text-muted">A Google Map appears here once a map link is added in the site settings.</p>
              )}
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
