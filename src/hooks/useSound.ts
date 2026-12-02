"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useSyncExternalStore,
} from "react";

export type SoundName =
  | "click"
  | "open"
  | "close"
  | "toggle"
  | "success"
  | "error";

const STORAGE_KEY = "ranim:sfx";
const SOUND_EVENT = "ranim:sfx-change";

function readPreference(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "on";
  } catch {
    return false;
  }
}

function subscribeToPreference(onChange: () => void): () => void {
  window.addEventListener(SOUND_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(SOUND_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

const PATTERNS: Record<SoundName, number[]> = {
  click: [520, 660],
  open: [420, 560, 720],
  close: [520, 380],
  toggle: [660, 880],
  success: [520, 660, 880],
  error: [220, 180],
};

export function useSound() {
  const enabled = useSyncExternalStore(
    subscribeToPreference,
    readPreference,
    () => false,
  );
  const enabledRef = useRef(false);
  const audioRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    enabledRef.current = enabled;
  }, [enabled]);

  const playRaw = useCallback((name: SoundName) => {
    if (typeof window === "undefined") return;

    try {
      const AudioContextClass =
        window.AudioContext ??
        (
          window as typeof window & {
            webkitAudioContext?: typeof AudioContext;
          }
        ).webkitAudioContext;

      if (!AudioContextClass) return;

      if (!audioRef.current) {
        audioRef.current = new AudioContextClass();
      }

      const context = audioRef.current;
      if (context.state === "suspended") {
        void context.resume();
      }

      const notes = PATTERNS[name];
      const now = context.currentTime;
      const noteLength = name === "success" ? 0.09 : 0.065;

      notes.forEach((frequency, index) => {
        const start = now + index * noteLength;
        const oscillator = context.createOscillator();
        const gain = context.createGain();

        oscillator.type = index % 2 === 0 ? "square" : "triangle";
        oscillator.frequency.setValueAtTime(frequency, start);

        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(0.026, start + 0.008);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + noteLength);

        oscillator.connect(gain);
        gain.connect(context.destination);
        oscillator.start(start);
        oscillator.stop(start + noteLength + 0.01);
        oscillator.addEventListener("ended", () => {
          oscillator.disconnect();
          gain.disconnect();
        });
      });
    } catch {
      // Audio is a progressive enhancement. Never let it break the interface.
    }
  }, []);

  const play = useCallback(
    (name: SoundName = "click") => {
      if (!enabledRef.current) return;
      playRaw(name);
    },
    [playRaw],
  );

  const toggleSound = useCallback(() => {
    const next = !enabledRef.current;
    enabledRef.current = next;

    try {
      window.localStorage.setItem(STORAGE_KEY, next ? "on" : "off");
    } catch {
      // Keep the in-memory preference when storage is unavailable.
    }

    window.dispatchEvent(new Event(SOUND_EVENT));
    if (next) playRaw("toggle");
  }, [playRaw]);

  return { enabled, play, toggleSound };
}
