import { ArchFrame } from "@/components/art/ArchFrame";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { images } from "@/content/images";
import { site } from "@/config/site";
import { contactLinks, formatAddress } from "@/lib/contact";

export function VisitCta() {
  return (
    <section aria-labelledby="visit-title" className="py-24 lg:py-32">
      <Container className="grid items-center gap-14 lg:grid-cols-12">
        <div className="mx-auto w-full max-w-[24rem] lg:col-span-5 lg:max-w-none">
          <ArchFrame image={images.showroom} sizes="(min-width: 1024px) 36vw, 80vw" />
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <h2 id="visit-title" className="text-h2">Come and see it in person</h2>
          <p className="mt-5 max-w-[36rem] text-lead text-muted">
            Jewellery is chosen in the hand and on the skin. Book a time and we will have the pieces you liked ready, with tea, and no rush.
          </p>
          <address className="mt-8 grid gap-1 not-italic text-muted">
            <span className="text-ink">{formatAddress()}</span>
            {site.contact.hours.map((h) => (
              <span key={h.days}>{h.days}: {h.hours}</span>
            ))}
          </address>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="/visit#appointment" size="lg">Book a visit</Button>
            {site.features.showWhatsApp ? <Button href={contactLinks.whatsapp} size="lg" variant="outline">WhatsApp us</Button> : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
