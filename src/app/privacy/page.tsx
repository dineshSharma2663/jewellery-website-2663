import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Privacy notice", description: `How ${site.name} uses the details you share.`, path: "/privacy" });

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Privacy notice" lead="A short, plain notice for a demo site. A real store should have its notice reviewed under the Digital Personal Data Protection Act, 2023." />
      <section className="pb-28 pt-8">
        <Container>
          <div className="prose-measure grid gap-6 text-muted">
            <p><strong className="text-ink">What we collect.</strong> Only what you type into the booking form: your name, phone, optional email, the visit you want and any note.</p>
            <p><strong className="text-ink">Why.</strong> To confirm your appointment and prepare the pieces you asked about. Nothing else.</p>
            <p><strong className="text-ink">How long.</strong> Booking details are deleted 12 months after your visit unless you become a customer, when billing records are kept as tax law requires.</p>
            <p><strong className="text-ink">Your choices.</strong> Ask us to see, correct or delete your details at {site.contact.email}.</p>
            <p><strong className="text-ink">Cookies.</strong> This site stores only your colour theme and light or dark mode in your browser. There is no tracking.</p>
          </div>
        </Container>
      </section>
    </>
  );
}
