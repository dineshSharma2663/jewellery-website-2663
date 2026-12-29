/**
 * The site's signature shape: a cusped (multifoil) Mughal arch, as seen in the
 * Diwan-i-Khas at the Red Fort. Built once from geometry so it stays crisp at any size.
 *
 * Drawn in a 400 × 500 box: a two-centred pointed arch springing at y = 230,
 * its outline broken into scalloped lobes, then straight sides to the base.
 */
const W = 400;
const H = 500;
const SPRING = 230;
const R = 206;
const LOBES = 4; // per side
const BULGE = 0.62; // lobe radius as a multiple of its chord

function archPoint(side: "left" | "right", t: number): [number, number] {
  // Left side arc is centred at (R, SPRING); right side mirrored.
  const phiApex = Math.acos((R - W / 2) / R);
  const phi = t * phiApex;
  const x = R - R * Math.cos(phi);
  const y = SPRING - R * Math.sin(phi);
  return side === "left" ? [x, y] : [W - x, y];
}

const f = (n: number) => Math.round(n * 100) / 100;

function buildPath(): string {
  const left = Array.from({ length: LOBES + 1 }, (_, i) => archPoint("left", i / LOBES));
  const right = Array.from({ length: LOBES + 1 }, (_, i) => archPoint("right", 1 - i / LOBES));
  const pts = [...left, ...right.slice(1)];
  let d = `M0 ${H} L0 ${SPRING}`;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    const r = Math.hypot(x1 - x0, y1 - y0) * BULGE;
    d += ` A${f(r)} ${f(r)} 0 0 1 ${f(x1)} ${f(y1)}`;
  }
  d += ` L${W} ${H} Z`;
  return d;
}

export const JHAROKHA_VIEWBOX = { width: W, height: H };
export const jharokhaPath = buildPath();

/** The arch as a CSS mask image (an SVG data URL), stretched to the element's box. */
export const jharokhaMask = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${W} ${H}' preserveAspectRatio='none'><path d='${jharokhaPath}' fill='black'/></svg>`,
)}")`;
