import { cn } from "@/lib/cn";

/** Marks demo content so nobody mistakes it for a real offer, price or review. */
export function SampleTag({ label = "Sample", className }: { label?: string; className?: string }) {
  return (
    <span className={cn("inline-flex items-center rounded-full border border-current/25 px-2.5 py-0.5 text-[0.75rem] font-medium tracking-wide opacity-80", className)}>
      {label}
    </span>
  );
}
