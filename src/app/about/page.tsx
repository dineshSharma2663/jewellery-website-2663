import { CraftScroll } from "@/components/sections/CraftScroll";
import { PageHero } from "@/components/sections/PageHero";
import { TrustGrid } from "@/components/sections/TrustGrid";
import { VisitCta } from "@/components/sections/VisitCta";
import { ArchFrame } from "@/components/art/ArchFrame";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { images } from "@/content/images";
import { craftSteps, story, trustPoints } from "@/content/story";
import { site } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Our story and craft",
  description: `A Karol Bagh jeweller since ${site.establishedYear}, making most of what we sell in our own workshop.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero title={`Three generations, one workshop`} lead={story.intro} image={images.craftBench} />
      <section className="py-24 lg:py-32">
        <Container className="grid items-center gap-14 lg:grid-cols-12">
          <div className="mx-auto w-full max-w-[24rem] lg:col-span-5 lg:max-w-none">
            <ArchFrame image={images.craftHands} sizes="(min-width: 1024px) 36vw, 80vw" />
          </div>
          <ul className="grid gap-10 lg:col-span-6 lg:col-start-7">
            {story.values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={i * 0.06} className="border-t border-line pt-6">
                <h2 className="font-display text-[2rem] leading-tight">{v.title}</h2>
                <p className="mt-3 max-w-[44ch] text-muted">{v.body}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>
      <CraftScroll steps={craftSteps} />
      <TrustGrid points={trustPoints} />
      <VisitCta />
    </>
  );
}
