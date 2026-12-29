"use client";

import { AnimatePresence, motion, useInView, useReducedMotion, useScroll, useSpring } from "motion/react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { getImage } from "@/lib/images";
import type { CraftStep } from "@/types";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * How a piece is made, told as you scroll: the photo stays pinned and changes with
 * each step while a metal thread fills. On phones each step carries its own photo.
 */
export function CraftScroll({ steps }: { steps: CraftStep[] }) {
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start center", "end center"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section aria-labelledby="craft-title" className="bg-feature py-24 text-on-feature lg:py-32">
      <Container>
        <div className="max-w-[44rem]">
          <h2 id="craft-title" className="text-h2">From sketch to hallmark</h2>
          <p className="mt-5 text-lead text-feature-muted">Five steps, most of them by hand, all of them a short walk from the showroom.</p>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="hidden lg:col-span-6 lg:block">
            <div className="sticky top-[calc(var(--header-h)+2rem)] h-[calc(100svh-var(--header-h)-4rem)] overflow-hidden rounded-[3px] bg-feature-line">
              {steps.map((s, i) => (
                <motion.div
                  key={s.title}
                  className="absolute inset-0"
                  initial={false}
                  animate={i === active ? { opacity: 1, scale: 1.02 } : { opacity: 0, scale: reduce ? 1.02 : 1.12 }}
                  transition={{ duration: 1.1, ease: EASE }}
                >
                  <Image src={getImage(s.image).src} alt={i === active ? getImage(s.image).alt : ""} fill sizes="45vw" className="object-cover" />
                </motion.div>
              ))}
              <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,color-mix(in_oklab,var(--color-feature)_85%,transparent))]" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-8">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={active}
                    className="font-display text-[2.4rem] leading-none"
                    initial={reduce ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? { opacity: 0 } : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.5, ease: EASE }}
                  >
                    {steps[active].title}
                  </motion.p>
                </AnimatePresence>
                <p className="tabular text-[0.9rem] text-feature-muted">
                  {String(active + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")}
                </p>
              </div>
            </div>
          </div>

          <div className="relative lg:col-span-5 lg:col-start-8">
            <div aria-hidden="true" className="absolute bottom-0 left-0 top-0 hidden w-px bg-feature-line lg:block">
              <motion.div className="h-full w-full origin-top bg-feature-metal" style={{ scaleY: reduce ? 1 : progress }} />
            </div>
            <ol ref={listRef} className="grid gap-14 lg:gap-0 lg:pl-12">
              {steps.map((s, i) => (
                <Step key={s.title} step={s} index={i} active={i === active} onActive={setActive} />
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Step({ step, index, active, onActive }: { step: CraftStep; index: number; active: boolean; onActive: (index: number) => void }) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });
  useEffect(() => {
    if (inView) onActive(index);
  }, [inView, index, onActive]);
  const image = getImage(step.image);

  return (
    <li ref={ref} className="lg:flex lg:min-h-[70svh] lg:items-center">
      <div className={`transition-opacity duration-700 ${active ? "lg:opacity-100" : "lg:opacity-40"}`}>
        <div className="relative mb-6 aspect-[4/3] overflow-hidden rounded-[3px] lg:hidden">
          <Image src={image.src} alt={image.alt} fill sizes="100vw" className="object-cover" />
        </div>
        <p className="tabular text-[0.85rem] text-feature-metal">Step {index + 1}</p>
        <h3 className="mt-2 text-h3">{step.title}</h3>
        <p className="mt-4 max-w-[36rem] text-feature-muted">{step.body}</p>
      </div>
    </li>
  );
}
