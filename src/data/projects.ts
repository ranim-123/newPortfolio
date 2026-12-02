import type { Project } from "@/types/project";

/**
 * QUEST LOG
 * ---------------------------------------------------------------------------
 * Featured team builds and repositories. Descriptions stay close to what the
 * project pages and READMEs actually show. Set `repoVerified: false` when a
 * repository is part of a team workspace or is not publicly reachable, so the
 * UI can say so instead of implying a public link works for every visitor.
 * ---------------------------------------------------------------------------
 */
export const projects: Project[] = [
  {
    id: "licence-last",
    quest: "QUEST 001",
    title: "LICENCE-LAST",
    subtitle: "A collaborative licence platform",
    description:
      "A team-built licence platform with a TypeScript codebase, containerized deployment, and a long-running branch history.",
    details: [
      "Built with a team; Ranim is listed among the repository contributors.",
      "The project page shows a TypeScript codebase, Docker/Compose setup, and GitHub Actions workflows.",
      "Part of a team workspace, so repository access may be limited.",
    ],
    tech: ["TypeScript", "Docker", "CI workflows"],
    repoUrl: "https://github.com/aymenmerabet5/licence-last",
    repoName: "aymenmerabet5/licence-last",
    status: "source",
    statusLabel: "TEAM BUILD",
    year: "2026",
    art: "license",
    repoVerified: false,
  },
  {
    id: "pharmeazor",
    quest: "QUEST 002",
    title: "PHARMEAZOR",
    subtitle: "A medication-safety assistant for Algeria",
    description:
      "A team project building a source-aware assistant for medicine-use and safety information.",
    details: [
      "The project targets 40 ingredients and is designed to cite product documents and abstain when the evidence is missing.",
      "The repository combines a Python backend (FastAPI/Django) with a React/Vite frontend.",
      "The current /ask endpoint is a model-only baseline; retrieval is the next milestone.",
    ],
    tech: ["Python", "FastAPI", "Django", "React", "Vite"],
    repoUrl: "https://github.com/alix-x0/pharmeazor",
    repoName: "alix-x0/pharmeazor",
    status: "source",
    statusLabel: "TEAM BUILD",
    year: "2026",
    art: "pharma",
    repoVerified: true,
  },
  {
    id: "eventive",
    quest: "QUEST 003",
    title: "EVENTIVE",
    subtitle: "An event platform for staff and guests",
    description:
      "A TypeScript event-management platform with multi-role staff access, payments, and containerized deployment.",
    details: [
      "Built with a team around event management, multiple staff roles, and payment integration.",
      "The repository includes a Next.js app, Drizzle configuration, a Bun lockfile, and Docker/Compose files.",
      "Part of a team workspace, so repository access may be limited.",
    ],
    tech: ["TypeScript", "Next.js", "Drizzle", "Bun", "Docker"],
    repoUrl: "https://github.com/aymenmerabet5/eventive",
    repoName: "aymenmerabet5/eventive",
    status: "source",
    statusLabel: "TEAM BUILD",
    year: "2025",
    art: "event",
    repoVerified: false,
  },
];
