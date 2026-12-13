import type { SVGProps } from "react";

/**
 * Wordmark monogram: a rounded ink tile with a Fraunces "S".
 * Renders in `currentColor` so it works on the light and dark surfaces.
 */
export function Mark({ className, ...rest }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 40"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      <rect width="40" height="40" rx="10" fill="currentColor" />
      <text
        x="20"
        y="27.6"
        textAnchor="middle"
        fontFamily="Fraunces, Georgia, serif"
        fontSize="25"
        fontWeight="400"
        fill="#f6f1e8"
        style={{ fontVariationSettings: '"SOFT" 0, "WONK" 1' }}
      >
        S
      </text>
    </svg>
  );
}
