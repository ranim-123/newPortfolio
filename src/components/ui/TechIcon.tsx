"use client";

import {
  siApachecassandra,
  siCplusplus,
  siCloudflare,
  siCss,
  siDart,
  siDocker,
  siExpress,
  siFlutter,
  siGit,
  siGithub,
  siHtml5,
  siJavascript,
  siMongodb,
  siNeo4j,
  siNextdotjs,
  siNodedotjs,
  siOpenjdk,
  siPhp,
  siPostgresql,
  siPython,
  siReact,
  siRedis,
  siTailwindcss,
  siTypescript,
} from "simple-icons";
import { cn, readableIconColor } from "@/lib/utils";

type IconData = { path: string; hex: string };

const brandIcons: Record<string, IconData> = {
  python: siPython,
  php: siPhp,
  javascript: siJavascript,
  typescript: siTypescript,
  java: siOpenjdk,
  dart: siDart,
  cplusplus: siCplusplus,
  nextjs: siNextdotjs,
  react: siReact,
  tailwindcss: siTailwindcss,
  nodejs: siNodedotjs,
  express: siExpress,
  flutter: siFlutter,
  html5: siHtml5,
  css: siCss,
  postgresql: siPostgresql,
  mongodb: siMongodb,
  cassandra: siApachecassandra,
  neo4j: siNeo4j,
  redis: siRedis,
  cloudflare: siCloudflare,
  docker: siDocker,
  git: siGit,
  github: siGithub,
};

const fallbackIcons: Record<string, { label: string; color: string }> = {
  assembly: { label: "ASM", color: "#C7A46B" },
  javafx: { label: "FX", color: "#FF7800" },
  oracle: { label: "ORA", color: "#F80000" },
};

interface TechIconProps {
  slug: string;
  color: string;
  className?: string;
}

export function TechIcon({ slug, color, className }: TechIconProps) {
  const icon = brandIcons[slug];
  const fallback = fallbackIcons[slug];

  if (icon) {
    return (
      <svg
        viewBox="0 0 24 24"
        width="30"
        height="30"
        aria-hidden="true"
        focusable="false"
        className={cn("h-7 w-7 sm:h-8 sm:w-8", className)}
        style={{ color: readableIconColor(icon.hex) }}
      >
        <path fill="currentColor" d={icon.path} />
      </svg>
    );
  }

  if (fallback) {
    return (
      <span
        aria-hidden="true"
        className={cn(
          "font-display text-[0.58rem] tracking-tight sm:text-[0.65rem]",
          className,
        )}
        style={{ color: readableIconColor(fallback.color.replace("#", "")) }}
      >
        {fallback.label}
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      className={cn("font-display text-[0.62rem]", className)}
      style={{ color: readableIconColor(color.replace("#", "")) }}
    >
      {"</>"}
    </span>
  );
}
