import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

const objects = [
  { left: "8%", top: "18%", color: "#5EE7FF", delay: "0s", size: 5 },
  { left: "17%", top: "68%", color: "#C4A7FF", delay: "1.1s", size: 4 },
  { left: "44%", top: "10%", color: "#FFD166", delay: "2.1s", size: 3 },
  { left: "72%", top: "12%", color: "#FF8AD8", delay: "0.6s", size: 4 },
  { left: "91%", top: "52%", color: "#5EE7FF", delay: "1.8s", size: 3 },
  { left: "61%", top: "76%", color: "#67E8A5", delay: "2.7s", size: 4 },
];

export function FloatingObjects({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className,
      )}
      aria-hidden="true"
    >
      {objects.map((object, index) => (
        <span
          key={`${object.left}-${object.top}`}
          className="pixel-spark"
          style={
            {
              left: object.left,
              top: object.top,
              width: object.size,
              height: object.size,
              backgroundColor: object.color,
              animationDelay: object.delay,
              opacity: 0.55,
            } as CSSProperties
          }
          data-index={index}
        />
      ))}
    </div>
  );
}
