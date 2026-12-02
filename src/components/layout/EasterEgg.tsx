"use client";

import { useEffect, useRef, useState } from "react";
import { Sparkles, X } from "lucide-react";
import { useSoundContext } from "@/components/layout/SoundProvider";

const SEQUENCE = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
] as const;

export function EasterEgg() {
  const [unlocked, setUnlocked] = useState(false);
  const progress = useRef(0);
  const timer = useRef<number | null>(null);
  const { play } = useSoundContext();

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        target.closest("input, textarea, select, [contenteditable='true']")
      ) {
        return;
      }

      const expected = SEQUENCE[progress.current];
      if (event.key === expected) {
        progress.current += 1;
        if (progress.current === SEQUENCE.length) {
          progress.current = 0;
          setUnlocked(true);
          play("success");
        }
      } else {
        progress.current = event.key === SEQUENCE[0] ? 1 : 0;
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [play]);

  useEffect(() => {
    if (!unlocked) return;

    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setUnlocked(false), 7000);

    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, [unlocked]);

  if (!unlocked) return null;

  return (
    <div className="easter-toast" role="status" aria-live="polite">
      <div className="flex items-start gap-3">
        <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center border border-gold/60 bg-gold/10 text-gold">
          <Sparkles size={15} aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-display text-[0.55rem] leading-relaxed text-gold">
            CHEAT CODE ACCEPTED
          </p>
          <p className="mt-2 font-terminal text-[1.02rem] leading-tight text-muted">
            Infinite curiosity unlocked. The real secret is showing up and
            building — one quest at a time.
          </p>
        </div>
        <button
          type="button"
          className="text-dim transition-colors hover:text-ink"
          onClick={() => setUnlocked(false)}
          aria-label="Dismiss secret message"
          data-sfx="close"
        >
          <X size={15} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
