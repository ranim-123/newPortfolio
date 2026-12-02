import { cn } from "@/lib/utils";

const clusters = [
  {
    left: "6%",
    top: "16%",
    points: [
      [0, 0, "#5EE7FF"],
      [18, 8, "#C4A7FF"],
      [-8, 22, "#5EE7FF"],
    ],
  },
  {
    right: "8%",
    top: "32%",
    points: [
      [0, 0, "#FFD166"],
      [-16, 12, "#C4A7FF"],
      [12, 20, "#5EE7FF"],
    ],
  },
  {
    left: "18%",
    bottom: "10%",
    points: [
      [0, 0, "#C4A7FF"],
      [16, 10, "#5EE7FF"],
      [4, 22, "#FF8AD8"],
    ],
  },
] as const;

export function PixelDecorations({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 hidden overflow-hidden md:block",
        className,
      )}
      aria-hidden="true"
    >
      {clusters.map((cluster, clusterIndex) => (
        <span
          key={clusterIndex}
          className="absolute block"
          style={{
            left: "left" in cluster ? cluster.left : undefined,
            right: "right" in cluster ? cluster.right : undefined,
            top: "top" in cluster ? cluster.top : undefined,
            bottom: "bottom" in cluster ? cluster.bottom : undefined,
          }}
        >
          {cluster.points.map(([x, y, color], pointIndex) => (
            <span
              key={pointIndex}
              className="absolute block h-[3px] w-[3px]"
              style={{
                left: x,
                top: y,
                backgroundColor: color,
                opacity: 0.55,
              }}
            />
          ))}
        </span>
      ))}
    </div>
  );
}
