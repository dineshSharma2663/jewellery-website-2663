import { JHAROKHA_VIEWBOX, jharokhaPath } from "./jharokha";

/** The jharokha arch at logo size. */
export function ArchMark({ className }: { className?: string }) {
  const { width, height } = JHAROKHA_VIEWBOX;
  return (
    <svg viewBox={`-20 -20 ${width + 40} ${height + 40}`} className={className} aria-hidden="true" fill="none">
      <path d={jharokhaPath} stroke="currentColor" strokeWidth="26" strokeLinejoin="round" />
      <circle cx={width / 2} cy={height * 0.6} r="34" fill="currentColor" />
    </svg>
  );
}
