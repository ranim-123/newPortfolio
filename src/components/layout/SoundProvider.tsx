"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  type ReactNode,
} from "react";
import { useSound, type SoundName } from "@/hooks/useSound";

const SFX_NAMES: readonly string[] = [
  "click",
  "open",
  "close",
  "toggle",
  "success",
  "error",
];

interface SoundContextValue {
  enabled: boolean;
  play: (name?: SoundName) => void;
  toggleSound: () => void;
}

const SoundContext = createContext<SoundContextValue | null>(null);

export function SoundProvider({ children }: { children: ReactNode }) {
  const { enabled, play, toggleSound } = useSound();

  useEffect(() => {
    const onActivate = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const trigger = target.closest<HTMLElement>("[data-sfx]");
      const requested = trigger?.dataset.sfx;
      if (!requested || !SFX_NAMES.includes(requested)) return;

      play(requested as SoundName);
    };

    document.addEventListener("click", onActivate, true);
    return () => document.removeEventListener("click", onActivate, true);
  }, [play]);

  const value = useMemo(
    () => ({ enabled, play, toggleSound }),
    [enabled, play, toggleSound],
  );

  return (
    <SoundContext.Provider value={value}>{children}</SoundContext.Provider>
  );
}

export function useSoundContext(): SoundContextValue {
  const context = useContext(SoundContext);
  if (!context) {
    throw new Error("useSoundContext must be used inside SoundProvider.");
  }
  return context;
}
