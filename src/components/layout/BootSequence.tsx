"use client";

import { useCallback, useEffect, useState } from "react";
import { Power } from "lucide-react";
import { BrandMark } from "@/components/ui/BrandMark";

const BOOT_KEY = "ranim:booted";
const BOOT_TIME = 1500;
const EXIT_TIME = 340;

type BootState = "booting" | "leaving" | "done";

export function BootSequence() {
  const [state, setState] = useState<BootState>("booting");

  const dismiss = useCallback(() => {
    setState((current) => (current === "booting" ? "leaving" : current));
    try {
      window.sessionStorage.setItem(BOOT_KEY, "1");
    } catch {
      // The intro is cosmetic; storage failure should not block the site.
    }
  }, []);

  useEffect(() => {
    if (state !== "booting") return;

    let alreadyBooted = false;
    try {
      alreadyBooted = window.sessionStorage.getItem(BOOT_KEY) === "1";
    } catch {
      // Treat blocked storage as a first visit.
    }

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (alreadyBooted || reduceMotion) {
      // The inline script in the root layout already hid the overlay before
      // paint. Leaving the state alone avoids a cascading render on mount.
      document.documentElement.dataset.boot = "skip";
      return;
    }

    const timer = window.setTimeout(dismiss, BOOT_TIME);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" || event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        dismiss();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [dismiss, state]);

  useEffect(() => {
    if (state !== "leaving") return;
    document.documentElement.dataset.boot = "skip";
    const timer = window.setTimeout(() => setState("done"), EXIT_TIME);
    return () => window.clearTimeout(timer);
  }, [state]);

  if (state === "done") return null;

  return (
    <div
      className="boot-screen"
      data-leaving={state === "leaving" ? "true" : "false"}
      aria-label="Portfolio intro"
      role="status"
      aria-live="polite"
    >
      <div className="relative z-10 w-full max-w-md px-6">
        <div className="mb-5 flex items-center gap-4">
          <span className="grid h-14 w-14 place-items-center border-2 border-cyan bg-abyss shadow-[4px_4px_0_#02020a]">
            <BrandMark className="h-8 w-8" />
          </span>
          <div>
            <p className="font-display text-[0.62rem] leading-relaxed text-ink">
              RANIM // DEV REALM
            </p>
            <p className="mt-1 font-terminal text-[1rem] tracking-[0.14em] text-dim uppercase">
              Save file v1.0
            </p>
          </div>
        </div>

        <div className="border-2 border-line bg-panel/90 p-4 shadow-pixel">
          <div className="space-y-1.5 font-terminal text-[1.02rem] leading-tight tracking-wide text-muted">
            <p className="text-cyan">&gt; loading player profile_</p>
            <p>&gt; mounting skills inventory</p>
            <p>&gt; checking quest log</p>
            <p className="text-mint">&gt; all systems ready</p>
          </div>

          <div className="boot-progress mt-4" aria-hidden="true">
            <div className="boot-progress-fill" />
          </div>

          <div className="mt-4 flex items-center justify-between gap-3">
            <span className="font-terminal text-[0.9rem] tracking-[0.08em] text-dim uppercase">
              Entering the realm...
            </span>
            <button
              type="button"
              className="boot-skip inline-flex items-center gap-1.5"
              onClick={dismiss}
              data-sfx="click"
            >
              <Power size={12} aria-hidden="true" />
              Skip
            </button>
          </div>
        </div>

        <p className="mt-4 text-center font-terminal text-[0.92rem] tracking-[0.1em] text-dim">
          Press Esc or Enter to skip the intro
        </p>
      </div>
    </div>
  );
}
