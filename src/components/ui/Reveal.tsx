"use client";

import type { ReactNode } from "react";
import { MotionConfig, motion } from "motion/react";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  amount?: number;
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 24,
  amount = 0.12,
}: RevealProps) {
  return (
    <MotionConfig reducedMotion="never">
      <motion.div
        className={cn("reveal-motion", className)}
        initial={{ opacity: 0, y }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount }}
        transition={{
          duration: 0.55,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        {children}
      </motion.div>
    </MotionConfig>
  );
}
