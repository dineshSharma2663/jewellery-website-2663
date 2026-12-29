"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { cn } from "@/lib/cn";
import type { SiteImage } from "@/types";
import { JHAROKHA_VIEWBOX, jharokhaMask, jharokhaPath } from "./jharokha";

type Props = {
  image: SiteImage;
  sizes: string;
  preload?: boolean;
  className?: string;
  /** Draw the gold outline offset behind the photo. */
  outline?: boolean;
  /** Animate the outline drawing in on load (the hero's one orchestrated moment). */
  drawOutline?: boolean;
};

const EASE = [0.22, 1, 0.36, 1] as const;

/** A photo seen through the cusped jharokha arch, with an optional metal outline. */
export function ArchFrame({ image, sizes, preload, className, outline = true, drawOutline = false }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const { width, height } = JHAROKHA_VIEWBOX;

  return (
    <div ref={ref} className={cn("relative aspect-[4/5]", className)}>
      {outline ? (
        <svg
          aria-hidden="true"
          viewBox={`-12 -12 ${width + 24} ${height + 24}`}
          preserveAspectRatio="none"
          className="absolute -inset-3 h-[calc(100%+1.5rem)] w-[calc(100%+1.5rem)] translate-x-3 -translate-y-3 overflow-visible text-metal sm:translate-x-5 sm:-translate-y-5"
        >
          <motion.path
            d={jharokhaPath}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            vectorEffect="non-scaling-stroke"
            initial={drawOutline && !reduce ? { pathLength: 0, opacity: 0 } : false}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 2.4, delay: 0.3, ease: EASE }}
          />
        </svg>
      ) : null}
      <motion.div
        className="absolute inset-0 overflow-hidden bg-surface"
        style={{ maskImage: jharokhaMask, WebkitMaskImage: jharokhaMask, maskSize: "100% 100%", WebkitMaskSize: "100% 100%" }}
        initial={drawOutline && !reduce ? { opacity: 0, scale: 0.97 } : false}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.6, ease: EASE }}
      >
        <motion.div className="absolute inset-x-0 -top-[8%] -bottom-[8%]" style={{ y: reduce ? 0 : y }}>
          <motion.div
            className="relative h-full w-full"
            initial={drawOutline && !reduce ? { scale: 1.12 } : false}
            animate={{ scale: 1 }}
            transition={{ duration: 3.2, ease: EASE }}
          >
            <Image src={image.src} alt={image.alt} fill sizes={sizes} preload={preload} className="object-cover" />
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
