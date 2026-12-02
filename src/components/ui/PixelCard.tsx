import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface PixelCardProps extends HTMLAttributes<HTMLDivElement> {
  accent?: "none" | "cyan" | "violet" | "mint" | "gold";
  glow?: boolean;
}

const accentClasses = {
  none: "",
  cyan: "hover:border-cyan/60",
  violet: "hover:border-plum/60",
  mint: "hover:border-mint/60",
  gold: "hover:border-gold/60",
};

export function PixelCard({
  accent = "none",
  glow = false,
  className,
  children,
  ...props
}: PixelCardProps) {
  return (
    <div
      className={cn(
        "border-2 border-line bg-panel/80 transition-colors duration-150",
        glow && "pixel-panel-glow",
        accentClasses[accent],
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
