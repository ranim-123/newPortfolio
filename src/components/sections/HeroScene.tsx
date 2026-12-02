"use client";

import { useState } from "react";
import { PixelEnvironment } from "@/components/illustrations/PixelEnvironment";
import { PixelWindow } from "@/components/ui/PixelWindow";

const ranimLines = [
  "Hey, traveler. I'm Ranim. Welcome to the dev realm.",
  "I learn by building — web, mobile, and whatever the next quest requires.",
  "The quest log is real. The pixels are hand-placed. The explosions are CSS.",
];

const catLines = [
  "Desk cat: “mrrp.” Translation: ship the project.",
  "Desk cat has reviewed the code. Feedback: more naps.",
  "This cat is decorative. The portfolio is real. Probably.",
];

export function HeroScene() {
  const [speaker, setSpeaker] = useState<"ranim" | "cat">("ranim");
  const [lineIndex, setLineIndex] = useState(0);

  const talkToRanim = () => {
    setSpeaker("ranim");
    setLineIndex((current) => (current + 1) % ranimLines.length);
  };

  const talkToCat = () => {
    setSpeaker("cat");
    setLineIndex((current) => (current + 1) % catLines.length);
  };

  const line = speaker === "cat" ? catLines[lineIndex] : ranimLines[lineIndex];

  return (
    <PixelWindow
      title="ranim@realm: ~/workspace"
      titleExtra={
        <>
          <span className="status-dot" aria-hidden="true" />
          SAVE 01
        </>
      }
      tone="cyan"
      panel="raised"
      bodyClassName="p-2 sm:p-3"
      className="mx-auto w-full max-w-[44rem]"
    >
      <div className="hero-scene-shell">
        <span className="hero-scene-badge">LIVE SAVE</span>

        <div className="scan-corners relative overflow-hidden border-2 border-line bg-abyss">
          <PixelEnvironment />
        </div>

        <button
          type="button"
          className="character-hitbox focus-visible:outline-cyan"
          onClick={talkToRanim}
          aria-label="Talk to Ranim's pixel character"
          title="Talk to Ranim"
          data-sfx="click"
        />
        <button
          type="button"
          className="cat-hitbox focus-visible:outline-gold"
          onClick={talkToCat}
          aria-label="Interact with the pixel desk cat"
          title="Interact with the desk cat"
          data-sfx="click"
        />

        <div className="hero-dialogue pointer-events-none" role="status" aria-live="polite">
          <span className="mb-1.5 flex items-center justify-between gap-3">
            <span className="font-display text-[0.44rem] leading-none text-cyan">
              {speaker === "cat" ? "DESK CAT" : "RANIM"}
            </span>
            <span className="font-terminal text-[0.78rem] tracking-[0.08em] text-dim uppercase">
              {speaker === "cat" ? "side quest" : "player 01"}
            </span>
          </span>
          <span className="block min-h-[2.3em]">{line}</span>
          <span className="mt-1.5 block font-terminal text-[0.76rem] tracking-[0.07em] text-dim uppercase">
            click a sprite to talk
          </span>
        </div>
      </div>
    </PixelWindow>
  );
}
