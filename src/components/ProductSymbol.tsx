import type { Accent, ProductGlyph } from "@/lib/site";

// The Momentum "M + dots" mark with a product badge, matching the
// Product Symbol components in Figma.
const BADGE: Record<Accent, string> = {
  red: "#EB0045",
  blue: "#034CAF",
  yellow: "#F8B90E",
  green: "#04B256",
};

const GLYPHS: Record<ProductGlyph, React.ReactNode> = {
  cross: (
    <>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </>
  ),
  tooth: (
    <path d="M7 3.5c-2.2 0-4 1.6-4 4.6 0 2.8 1.4 4.8 1.9 7.6.4 2.4 1 4.8 2.5 4.8s1.6-2.6 2.4-5.2c.4-1.3 2-1.3 2.4 0 .8 2.6.9 5.2 2.4 5.2s2.1-2.4 2.5-4.8c.5-2.8 1.9-4.8 1.9-7.6 0-3-1.8-4.6-4-4.6-1.6 0-2.6 1-5 1s-3.4-1-5-1z" />
  ),
  pill: (
    <>
      <path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z" />
      <path d="m8.5 8.5 7 7" />
    </>
  ),
  dumbbell: (
    <>
      <path d="M14.4 14.4 9.6 9.6" />
      <path d="M18.657 21.485a2 2 0 1 1-2.829-2.828l-1.767 1.768a2 2 0 1 1-2.829-2.829l6.364-6.364a2 2 0 1 1 2.829 2.829l-1.768 1.767a2 2 0 1 1 2.828 2.829z" />
      <path d="m21.5 21.5-1.4-1.4" />
      <path d="M3.9 3.9 2.5 2.5" />
      <path d="M6.404 12.768a2 2 0 1 1-2.829-2.829l1.768-1.767a2 2 0 1 1-2.828-2.829l2.828-2.828a2 2 0 1 1 2.829 2.828l1.767-1.768a2 2 0 1 1 2.829 2.829z" />
    </>
  ),
  bone: (
    <path d="M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z" />
  ),
  hardhat: (
    <>
      <path d="M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5" />
      <path d="M14 6a6 6 0 0 1 6 6v3" />
      <path d="M4 15v-3a6 6 0 0 1 6-6" />
      <rect x="2" y="15" width="20" height="4" rx="1" />
    </>
  ),
};

export function ProductSymbol({
  glyph,
  badge,
  size = 56,
  title,
}: {
  glyph: ProductGlyph;
  badge: Accent;
  size?: number;
  title?: string;
}) {
  const fg = badge === "yellow" ? "#0B1B33" : "#FFFFFF";
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 128 128"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {[
        ["#EB0045", 17.5],
        ["#034CAF", 39],
        ["#F8B90E", 60.5],
        ["#04B256", 82],
      ].map(([c, x]) => (
        <circle key={String(x)} cx={x as number} cy={15} r={10.75} fill={c as string} />
      ))}
      <path d="M6 32 H23 L50 76 L77 32 H94 V100 H78 V58 L56 94 H44 L22 58 V100 H6 Z" fill="#034CAF" />
      <circle cx={96} cy={96} r={31} fill={BADGE[badge]} stroke="#FFFFFF" strokeWidth={5} />
      <g
        transform="translate(78.4 78.4) scale(1.47)"
        fill="none"
        stroke={fg}
        strokeWidth={glyph === "cross" ? 3.4 : 2.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {GLYPHS[glyph]}
      </g>
    </svg>
  );
}
