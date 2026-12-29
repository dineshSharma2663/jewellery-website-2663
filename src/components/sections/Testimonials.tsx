import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SampleTag } from "@/components/ui/SampleTag";
import type { Testimonial } from "@/types";

export function Testimonials({ items }: { items: Testimonial[] }) {
  return (
    <section aria-labelledby="voices-title" className="bg-surface py-24 lg:py-28">
      <Container>
        <div className="flex flex-wrap items-center gap-4">
          <h2 id="voices-title" className="text-h2">In our customers&rsquo; words</h2>
          <SampleTag label="Sample reviews" className="text-muted" />
        </div>
        <ul className="mt-12 grid gap-8 md:grid-cols-3">
          {items.map((t, i) => (
            <Reveal as="li" key={t.quote} delay={i * 0.07}>
              <figure>
                <blockquote className="font-display text-[1.6rem] leading-snug">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="mt-5 text-[0.9rem] text-muted">{t.name}, {t.context.toLowerCase()}</figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
