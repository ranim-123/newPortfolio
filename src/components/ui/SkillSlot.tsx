"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { Skill } from "@/types/skill";
import { skillCategories } from "@/data/skills";
import { TechIcon } from "@/components/ui/TechIcon";
import { PixelTooltip } from "@/components/ui/PixelTooltip";

interface SkillSlotProps {
  skill: Skill;
  index: number;
}

export function SkillSlot({ skill, index }: SkillSlotProps) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const tooltipId = useId();
  const category = skillCategories.find((item) => item.id === skill.category);

  useEffect(() => {
    if (!open) return;

    const closeOnOutsidePress = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (buttonRef.current?.contains(target)) return;
      setOpen(false);
    };

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", closeOnOutsidePress);
    document.addEventListener("keydown", closeOnEscape);

    return () => {
      document.removeEventListener("pointerdown", closeOnOutsidePress);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        className="inventory-slot"
        aria-label={`${skill.name} — ${skill.description}`}
        aria-describedby={open ? tooltipId : undefined}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") setOpen(true);
        }}
        onPointerLeave={(event) => {
          if (event.pointerType === "mouse") setOpen(false);
        }}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={() => setOpen(true)}
        data-sfx="click"
      >
        <span className="flex w-full items-start justify-between gap-2">
          <span className="inventory-slot-index">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span
            className="h-1.5 w-1.5"
            style={{ backgroundColor: skill.color }}
            aria-hidden="true"
          />
        </span>

        <span className="flex flex-1 flex-col justify-center">
          <span className="inventory-icon-frame" aria-hidden="true">
            <TechIcon slug={skill.icon} color={skill.color} />
          </span>
        </span>

        <span className="w-full">
          <span className="inventory-name block">{skill.name}</span>
          <span className="inventory-category block">{category?.gameLabel}</span>
        </span>
      </button>

      <PixelTooltip
        open={open}
        id={tooltipId}
        anchorRef={buttonRef}
        accent={category?.accent === "gold" ? "gold" : "cyan"}
      >
        <span className="mb-1 flex items-center justify-between gap-2">
          <span className="font-terminal text-[1.05rem] leading-none tracking-wide text-cyan">
            {skill.name}
          </span>
          <span className="font-terminal text-[0.82rem] tracking-wider text-dim uppercase">
            {category?.gameLabel}
          </span>
        </span>
        <span className="block text-[0.82rem] leading-relaxed text-muted">
          {skill.description}
        </span>
        <span className="mt-2 block border-t border-line pt-1.5 font-terminal text-[0.8rem] tracking-wider text-dim uppercase">
          Toolbox item · no proficiency rating
        </span>
      </PixelTooltip>
    </>
  );
}
