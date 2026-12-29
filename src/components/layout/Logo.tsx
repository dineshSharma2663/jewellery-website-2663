import Link from "next/link";
import { ArchMark } from "@/components/art/ArchMark";
import { site } from "@/config/site";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3 whitespace-nowrap" aria-label={`${site.name}, home`}>
      <ArchMark className="h-9 w-auto text-metal" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.55rem] font-medium tracking-[0.02em]">{site.shortName}</span>
        <span className="mt-1 text-[0.75rem] tracking-[0.04em] text-muted">Jewellers since {site.establishedYear}</span>
      </span>
    </Link>
  );
}
