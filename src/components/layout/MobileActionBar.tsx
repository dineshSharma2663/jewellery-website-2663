import Link from "next/link";
import { site } from "@/config/site";
import { contactLinks } from "@/lib/contact";

/** Thumb-reach actions on phones: the three things a jewellery customer does most. */
export function MobileActionBar() {
  const item = "flex flex-1 flex-col items-center justify-center gap-1 py-2.5 text-[0.75rem]";
  return (
    <nav aria-label="Quick actions" className="fixed inset-x-0 bottom-0 z-30 flex border-t border-line bg-bg/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden">
      <a href={contactLinks.tel} className={item}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>
        Call
      </a>
      {site.features.showWhatsApp ? (
        <a href={contactLinks.whatsapp} target="_blank" rel="noopener noreferrer" className={item}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" /></svg>
          WhatsApp
        </a>
      ) : null}
      <Link href="/rates" className={item}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M4 19h16M6 15l4-4 3 3 5-6" /></svg>
        Rates
      </Link>
      <Link href="/visit#appointment" className={`${item} bg-metal text-on-metal`}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M8 3v4M16 3v4M4 10h16" /></svg>
        Visit
      </Link>
    </nav>
  );
}
