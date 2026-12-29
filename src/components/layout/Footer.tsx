import Link from "next/link";
import { ArchMark } from "@/components/art/ArchMark";
import { Container } from "@/components/ui/Container";
import { imageCredit } from "@/content/images";
import { collections } from "@/content/collections";
import { mainNav, site } from "@/config/site";
import { contactLinks, formatAddress } from "@/lib/contact";

export function Footer() {
  return (
    <footer className="bg-feature pb-28 pt-20 text-on-feature lg:pb-12">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <ArchMark className="h-12 w-auto text-feature-metal" />
            <p className="mt-6 font-display text-[2rem] leading-tight">{site.name}</p>
            <p className="mt-3 max-w-[32ch] text-feature-muted">{site.tagline}. Hallmarked gold, polki, diamonds and silver since {site.establishedYear}.</p>
          </div>
          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
            <div>
              <p className="text-[0.85rem] font-medium text-feature-metal">Collections</p>
              <ul className="mt-4 grid gap-2.5 text-feature-muted">
                {collections.map((c) => (
                  <li key={c.slug}><Link href={`/collections/${c.slug}`} className="hover:text-on-feature">{c.title}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-[0.85rem] font-medium text-feature-metal">The store</p>
              <ul className="mt-4 grid gap-2.5 text-feature-muted">
                {mainNav.slice(2).map((n) => (
                  <li key={n.href}><Link href={n.href} className="hover:text-on-feature">{n.label}</Link></li>
                ))}
                <li><Link href="/privacy" className="hover:text-on-feature">Privacy</Link></li>
              </ul>
            </div>
            <div>
              <p className="text-[0.85rem] font-medium text-feature-metal">Visit</p>
              <address className="mt-4 grid gap-2.5 not-italic text-feature-muted">
                <span>{formatAddress()}</span>
                {site.contact.hours.map((h) => (
                  <span key={h.days}>{h.days}: {h.hours}</span>
                ))}
                <a href={contactLinks.tel} className="tabular hover:text-on-feature">{site.contact.phoneDisplay}</a>
                <a href={contactLinks.mailto} className="hover:text-on-feature">{site.contact.email}</a>
              </address>
            </div>
          </div>
        </div>
        <div className="mt-16 grid gap-3 border-t border-feature-line pt-8 text-[0.82rem] text-feature-muted sm:flex sm:flex-wrap sm:justify-between">
          <p>© {site.copyrightYear} {site.name}. {site.registration.bisLicence}. GSTIN {site.registration.gstin}.</p>
          <p>{site.registration.note} {imageCredit}</p>
        </div>
      </Container>
    </footer>
  );
}
