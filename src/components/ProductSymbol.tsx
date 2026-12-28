import type { Accent, ProductGlyph } from "@/lib/site";

// The Momentum "M + dots" mark with a product badge, matching the
// Product Symbol components in Figma.
export const BADGE: Record<Accent, string> = {
  red: "#EB0045",
  blue: "#034CAF",
  yellow: "#F8B90E",
  green: "#04B256",
};

export const GLYPHS: Record<ProductGlyph, React.ReactNode> = {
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

/** Folder ("EMR"/"ERP") + product badge, drawn at x = 346–465 in a 104-high box. */
function FolderBadge({ glyph, badge, label }: { glyph: ProductGlyph; badge: Accent; label: string }) {
  const fg = badge === "yellow" ? "#0B1B33" : "#FFFFFF";
  const blue = "#034CAF";
  const long = label.length > 3;
  return (
    <>
      <path d="M352 24a7 7 0 0 1 7-7h22l9 10h40a7 7 0 0 1 7 7v48a7 7 0 0 1-7 7h-71a7 7 0 0 1-7-7z" fill="#fff" stroke={blue} strokeWidth="5" strokeLinejoin="round" />
      <circle cx="362" cy="27" r="8.5" fill="#EB0045" stroke="#fff" strokeWidth="2" />
      <path d="M362 22.5v9M357.5 27h9" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M346 45a5 5 0 0 1 5-5h90a4 4 0 0 1 3.9 4.9l-8.4 38a6 6 0 0 1-5.9 4.6H350a5 5 0 0 1-5-5z" fill="#fff" stroke={blue} strokeWidth="5" strokeLinejoin="round" />
      <text x="392" y={long ? 71 : 73} textAnchor="middle" fontFamily="Inter Variable, Inter, Arial, sans-serif" fontWeight="800" fontSize={long ? 19 : 24} fill={blue}>
        {label}
      </text>
      <circle cx="446" cy="82" r="19" fill={BADGE[badge]} stroke="#fff" strokeWidth="3.5" />
      <g transform="translate(434.2 70.2) scale(0.98)" fill="none" stroke={fg} strokeWidth={glyph === "cross" ? 3 : 2.4} strokeLinecap="round" strokeLinejoin="round">
        {GLYPHS[glyph]}
      </g>
    </>
  );
}

/**
 * Product logo lockup as supplied by the client: Momentum wordmark + product folder + badge.
 * On small screens the wordmark is replaced by the Momentum "M + dots" mark.
 */
export function ProductLogo({
  glyph,
  badge,
  label,
  title,
  size = "lg",
}: {
  glyph: ProductGlyph;
  badge: Accent;
  label: string;
  title: string;
  size?: "sm" | "lg";
}) {
  const compact = size === "sm" ? "h-11 w-[97px]" : "h-14 w-[124px]";
  const full = size === "sm" ? "h-11 w-[198px]" : "h-16 w-[288px]";
  return (
    <span role="img" aria-label={title} className="inline-flex">
      {/* Compact: M + dots */}
      <svg viewBox="0 0 230 104" preserveAspectRatio="xMinYMid meet" aria-hidden className={`${compact} md:hidden`}>
        <g transform="translate(2 4) scale(0.98)">
          {[
            ["#EB0045", 17.5],
            ["#034CAF", 39],
            ["#F8B90E", 60.5],
            ["#04B256", 82],
          ].map(([c, x]) => (
            <circle key={String(x)} cx={x as number} cy={15} r={10.75} fill={c as string} />
          ))}
          <path d="M6 32 H23 L50 76 L77 32 H94 V100 H78 V58 L56 94 H44 L22 58 V100 H6 Z" fill="#034CAF" />
        </g>
        <g transform="translate(-238 0)">
          <FolderBadge glyph={glyph} badge={badge} label={label} />
        </g>
      </svg>
      {/* Full: wordmark */}
      <svg viewBox="0 0 468 104" preserveAspectRatio="xMinYMid meet" aria-hidden className={`hidden ${full} md:block`}>
        <image href="/momentum-wordmark.png" x="0" y="20" width="330" height="60" />
        <FolderBadge glyph={glyph} badge={badge} label={label} />
      </svg>
    </span>
  );
}
