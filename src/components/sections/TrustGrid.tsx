import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { TrustPoint } from "@/types";

/** What you can check for yourself: hallmark, HUID, bill breakup, certificates. */
export function TrustGrid({ points }: { points: TrustPoint[] }) {
  return (
    <section aria-labelledby="trust-title" className="py-24 lg:py-32">
      <Container>
        <SectionHeading id="trust-title" title="Things you can check before you pay" lead="Trust in jewellery should not rest on a name. Here is what we put in your hands." />
        <ul className="mt-14 grid gap-px overflow-hidden rounded-[4px] bg-line sm:grid-cols-2 lg:grid-cols-3">
          {points.map((p, i) => (
            <Reveal as="li" key={p.title} delay={(i % 3) * 0.06} className="bg-bg p-7 lg:p-9">
              <span aria-hidden="true" className="block h-px w-10 bg-metal" />
              <h3 className="mt-6 font-display text-[1.55rem] leading-tight">{p.title}</h3>
              <p className="mt-3 text-muted">{p.body}</p>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
