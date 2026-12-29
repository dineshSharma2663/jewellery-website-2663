import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { ParallaxImage } from "@/components/ui/ParallaxImage";
import type { SiteImage } from "@/types";

type Props = { title: ReactNode; lead?: ReactNode; image?: SiteImage; children?: ReactNode; crumbs?: ReactNode };

/** Inner-page header: a title block, then (optionally) a wide photo straddling the fold. */
export function PageHero({ title, lead, image, children, crumbs }: Props) {
  return (
    <section className="pb-4 pt-12 lg:pt-20">
      <Container>
        {crumbs}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <h1 className="text-h1 lg:col-span-7">{title}</h1>
          {lead ? <p className="text-lead text-muted lg:col-span-5 lg:pb-2">{lead}</p> : null}
        </div>
        {children}
        {image ? <ParallaxImage image={image} sizes="(min-width: 1408px) 1296px, 100vw" preload className="mt-12 aspect-[16/9] rounded-[3px] lg:mt-16 lg:aspect-[21/9]" /> : null}
      </Container>
    </section>
  );
}
