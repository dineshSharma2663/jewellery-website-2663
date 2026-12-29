import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Reveal } from "./Reveal";

type Props = { title: ReactNode; lead?: ReactNode; id?: string; align?: "start" | "center"; className?: string; tone?: "page" | "feature" };

export function SectionHeading({ title, lead, id, align = "start", className, tone = "page" }: Props) {
  return (
    <Reveal className={cn("max-w-[44rem]", align === "center" && "mx-auto text-center", className)}>
      <h2 id={id} className="text-h2">{title}</h2>
      {lead ? <p className={cn("mt-5 text-lead", tone === "page" ? "text-muted" : "text-feature-muted")}>{lead}</p> : null}
    </Reveal>
  );
}
