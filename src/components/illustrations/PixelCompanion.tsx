import { cn } from "@/lib/utils";

interface PixelCompanionProps {
  className?: string;
}

/**
 * A tiny two-frame pixel companion that hovers beside the hero copy.
 * Purely decorative, so it stays out of the accessibility tree.
 */
export function PixelCompanion({ className }: PixelCompanionProps) {
  return (
    <span className={cn("pixel-companion", className)} aria-hidden="true">
      <svg
        viewBox="0 0 32 32"
        className="pixel-svg block h-9 w-9"
        shapeRendering="crispEdges"
        focusable="false"
      >
        <g className="companion-bob">
          <rect x="8" y="28" width="16" height="2" fill="#05050F" opacity="0.65" />

          <rect x="15" y="4" width="2" height="4" fill="#C4A7FF" />
          <rect
            x="14"
            y="2"
            width="4"
            height="2"
            fill="#FFD166"
            className="companion-antenna"
          />

          <rect
            x="7"
            y="7"
            width="18"
            height="16"
            fill="#101124"
            stroke="#5EE7FF"
            strokeWidth="1"
          />
          <rect x="9" y="9" width="14" height="8" fill="#0A1B2E" />

          <g className="companion-blink">
            <rect x="11" y="11" width="3" height="4" fill="#5EE7FF" />
            <rect x="18" y="11" width="3" height="4" fill="#5EE7FF" />
          </g>

          <rect x="13" y="17" width="6" height="2" fill="#67E8A5" />
          <rect x="4" y="13" width="3" height="6" fill="#3F6F82" />
          <rect x="25" y="13" width="3" height="6" fill="#3F6F82" />
          <rect x="9" y="23" width="5" height="3" fill="#2A1D4D" />
          <rect x="18" y="23" width="5" height="3" fill="#2A1D4D" />
          <rect x="27" y="6" width="2" height="2" fill="#FF8AD8" className="twinkle" />
        </g>
      </svg>
    </span>
  );
}
