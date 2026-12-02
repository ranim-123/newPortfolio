"use client";

import type { ReactNode, RefObject } from "react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";

type TooltipPosition = {
  left: number;
  top: number;
  width: number;
  placement: "top" | "bottom";
};

interface PixelTooltipProps<T extends HTMLElement> {
  open: boolean;
  id: string;
  anchorRef: RefObject<T | null>;
  children: ReactNode;
  accent?: "cyan" | "gold";
}

export function PixelTooltip<T extends HTMLElement>({
  open,
  id,
  anchorRef,
  children,
  accent = "cyan",
}: PixelTooltipProps<T>) {
  const [position, setPosition] = useState<TooltipPosition | null>(null);

  useEffect(() => {
    if (!open) return;

    const updatePosition = () => {
      const anchor = anchorRef.current;
      if (!anchor) return;

      const rect = anchor.getBoundingClientRect();
      const width = Math.min(288, window.innerWidth - 28);
      const half = width / 2;
      const left = Math.min(
        Math.max(rect.left + rect.width / 2, half + 14),
        window.innerWidth - half - 14,
      );
      const showBelow = rect.top < 190;
      const top = showBelow ? rect.bottom + 12 : rect.top - 12;

      setPosition({
        left,
        top,
        width,
        placement: showBelow ? "bottom" : "top",
      });
    };

    updatePosition();
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);

    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [anchorRef, open]);

  if (!open || !position || typeof document === "undefined") return null;

  return createPortal(
    <div
      id={id}
      role="tooltip"
      className={cn(
        "pixel-tooltip fixed z-[130]",
        accent === "gold" && "border-gold",
      )}
      style={{
        left: position.left,
        top: position.top,
        width: position.width,
        transform:
          position.placement === "top"
            ? "translate(-50%, -100%)"
            : "translate(-50%, 0)",
      }}
    >
      {children}
    </div>,
    document.body,
  );
}
