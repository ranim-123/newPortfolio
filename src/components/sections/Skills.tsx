"use client";

import { useMemo, useState } from "react";
import { Boxes, Info } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { SkillSlot } from "@/components/ui/SkillSlot";
import {
  skillCategories,
  skillCount,
  skills,
} from "@/data/skills";
import type { SkillCategoryId } from "@/types/skill";

type FilterId = "all" | SkillCategoryId;

export function Skills() {
  const [filter, setFilter] = useState<FilterId>("all");

  const filters = useMemo(
    () => [
      {
        id: "all" as const,
        label: "All items",
        gameLabel: "Full inventory",
        count: skillCount,
      },
      ...skillCategories.map((category) => ({
        id: category.id,
        label: category.label,
        gameLabel: category.gameLabel,
        count: skills.filter((skill) => skill.category === category.id).length,
        accent: category.accent,
        description: category.description,
      })),
    ],
    [],
  );

  const visible = useMemo(
    () =>
      filter === "all"
        ? skills
        : skills.filter((skill) => skill.category === filter),
    [filter],
  );

  const selectedFilter = filters.find((item) => item.id === filter);
  const selectedDescription =
    filter === "all"
      ? "Every tool currently listed in the save file, sorted by category."
      : skillCategories.find((category) => category.id === filter)?.description;

  return (
    <section id="skills" className="section-shell relative py-20 sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionTitle
            index="03"
            eyebrow="Inventory"
            title="Tools in the bag."
            description="A working inventory of languages, frameworks, databases, and field tools. No proficiency bars — just an honest list of technologies being used and explored."
          />
        </Reveal>

        <Reveal delay={0.05} className="mt-9">
          <div className="flex flex-col gap-4 border-y border-line py-4 lg:flex-row lg:items-center lg:justify-between">
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter skills by category"
            >
              {filters.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="inventory-filter"
                  data-active={filter === item.id ? "true" : "false"}
                  aria-pressed={filter === item.id}
                  onClick={() => setFilter(item.id)}
                  data-sfx="click"
                >
                  {item.gameLabel}
                  <span className="inventory-filter-count">{item.count}</span>
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2.5 font-terminal text-[0.92rem] tracking-[0.06em] text-dim uppercase">
              <Info size={13} aria-hidden="true" />
              <span>Hover or focus a slot to inspect it</span>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="font-terminal text-[1.05rem] tracking-[0.08em] text-cyan uppercase">
                {selectedFilter?.gameLabel}
              </p>
              <p className="mt-1 max-w-2xl text-[0.92rem] leading-relaxed text-muted">
                {selectedDescription}
              </p>
            </div>
            <p
              className="font-terminal text-[0.92rem] tracking-[0.07em] text-dim uppercase"
              aria-live="polite"
            >
              {visible.length} of {skillCount} items
            </p>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-4 xl:grid-cols-6">
            {visible.map((skill) => (
              <SkillSlot
                key={skill.name}
                skill={skill}
                index={skills.indexOf(skill)}
              />
            ))}
          </div>

          <div className="inventory-readout mt-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-center gap-2 font-terminal text-[0.94rem] tracking-[0.06em] text-muted uppercase">
              <Boxes size={13} className="text-cyan" aria-hidden="true" />
              {skillCount} technologies · 4 categories
            </p>
            <p className="font-terminal text-[0.88rem] tracking-[0.05em] text-dim uppercase">
              Inventory is descriptive, not a rating.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
