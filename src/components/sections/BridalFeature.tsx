"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { images } from "@/content/images";

/**
 * Full-bleed bridal story. As it scrolls through, the photo eases back from a
 * close crop while a second portrait rises past it at a different speed (depth).
 */
export function BridalFeature() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.6], [1.25, 1]);
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const insetY = useTransform(scrollYProgress, [0, 1], ["30%", "-30%"]);
  const textY = useTransform(scrollYProgress, [0.1, 0.45], [60, 0]);
  const textOpacity = useTransform(scrollYProgress, [0.12, 0.4], [0, 1]);

  return (
    <section ref={ref} aria-labelledby="bridal-title" className="relative isolate overflow-hidden bg-feature text-on-feature">
      <motion.div className="absolute inset-x-0 -inset-y-[12%]" style={reduce ? undefined : { y, scale }}>
        <Image src={images.bridalVelvet.src} alt={images.bridalVelvet.alt} fill sizes="100vw" className="object-cover object-[50%_30%]" />
      </motion.div>
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,color-mix(in_oklab,var(--color-feature)_92%,transparent)_0%,color-mix(in_oklab,var(--color-feature)_60%,transparent)_50%,transparent)]" />

      <Container className="relative grid min-h-[100svh] items-center py-28 lg:grid-cols-12">
        <motion.div className="lg:col-span-6" style={reduce ? undefined : { y: textY, opacity: textOpacity }}>
          <h2 id="bridal-title" className="text-h1">A trousseau, designed with you</h2>
          <p className="mt-6 max-w-[34rem] text-lead text-on-feature/85">
            Sit with our designer, bring your outfit swatches and your mother&rsquo;s old pieces. We sketch, model and weigh every set before a gram of gold is cut, and deliver in six to eight weeks.
          </p>
          <ul className="mt-8 grid max-w-[34rem] gap-3 text-on-feature/85">
            {["Private bridal consultations, in store or on video", "Your old gold remade at the day's rate", "Fittings and adjustments until the wedding"].map((t) => (
              <li key={t} className="flex gap-3">
                <span aria-hidden="true" className="mt-[0.7em] h-px w-5 shrink-0 bg-feature-metal" />
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-3">
            <Button href="/visit?interest=bridal#appointment" size="lg">Book a bridal consultation</Button>
            <Button href="/collections/bridal" size="lg" variant="outline-feature">See bridal pieces</Button>
          </div>
        </motion.div>
        <motion.div
          aria-hidden="true"
          className="relative ml-auto mt-16 hidden aspect-[3/4] w-[min(22rem,28vw)] overflow-hidden rounded-t-[999px] border border-feature-metal/40 lg:col-span-4 lg:col-start-9 lg:mt-0 lg:block"
          style={reduce ? undefined : { y: insetY }}
        >
          <Image src={images.portraitTikka.src} alt="" fill sizes="22rem" className="object-cover" />
        </motion.div>
      </Container>
    </section>
  );
}
