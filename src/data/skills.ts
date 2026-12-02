import type { Skill, SkillCategory } from "@/types/skill";

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    label: "Programming Languages",
    gameLabel: "Spellbook",
    description: "Languages I reach for across coursework, experiments, and builds.",
    accent: "violet",
  },
  {
    id: "web-mobile",
    label: "Web & Mobile Development",
    gameLabel: "Toolbelt",
    description: "The frameworks and interfaces behind full-stack experiences.",
    accent: "cyan",
  },
  {
    id: "databases",
    label: "Databases",
    gameLabel: "Data Vaults",
    description: "Different ways to model, query, and store information.",
    accent: "mint",
  },
  {
    id: "tools",
    label: "Tools & Cloud",
    gameLabel: "Field Kit",
    description: "The utilities that keep the development world running.",
    accent: "gold",
  },
];

export const skills: Skill[] = [
  // Languages
  {
    name: "Python",
    icon: "python",
    category: "languages",
    description: "General-purpose scripting for algorithms, automation, and experiments.",
    color: "#3776AB",
  },
  {
    name: "PHP",
    icon: "php",
    category: "languages",
    description: "Server-side scripting for building dynamic web applications.",
    color: "#777BB4",
  },
  {
    name: "JavaScript",
    icon: "javascript",
    category: "languages",
    description: "The language of interactive experiences across the web.",
    color: "#F7DF1E",
  },
  {
    name: "TypeScript",
    icon: "typescript",
    category: "languages",
    description: "JavaScript with types for safer, more understandable applications.",
    color: "#3178C6",
  },
  {
    name: "Java",
    icon: "java",
    category: "languages",
    description: "Object-oriented programming for applications and desktop interfaces.",
    color: "#ED8B00",
  },
  {
    name: "Dart",
    icon: "dart",
    category: "languages",
    description: "The language powering cross-platform Flutter applications.",
    color: "#0175C2",
  },
  {
    name: "C++",
    icon: "cplusplus",
    category: "languages",
    description: "Close-to-the-metal programming for performance and fundamentals.",
    color: "#00599C",
  },
  {
    name: "Assembly",
    icon: "assembly",
    category: "languages",
    description: "Low-level instructions for understanding what the machine sees.",
    color: "#C7A46B",
  },

  // Web & mobile
  {
    name: "Next.js",
    icon: "nextjs",
    category: "web-mobile",
    description: "A React framework for full-stack web applications.",
    color: "#EDEDED",
  },
  {
    name: "React",
    icon: "react",
    category: "web-mobile",
    description: "Component-driven interfaces for modern web apps.",
    color: "#61DAFB",
  },
  {
    name: "Tailwind CSS",
    icon: "tailwindcss",
    category: "web-mobile",
    description: "Utility-first styling for fast, consistent interfaces.",
    color: "#06B6D4",
  },
  {
    name: "JavaFX",
    icon: "javafx",
    category: "web-mobile",
    description: "Rich desktop interfaces built with Java.",
    color: "#FF7800",
  },
  {
    name: "Node.js",
    icon: "nodejs",
    category: "web-mobile",
    description: "A JavaScript runtime for servers, APIs, and tooling.",
    color: "#5FA04E",
  },
  {
    name: "Express.js",
    icon: "express",
    category: "web-mobile",
    description: "A compact Node.js framework for web APIs and routes.",
    color: "#EDEDED",
  },
  {
    name: "Flutter",
    icon: "flutter",
    category: "web-mobile",
    description: "Cross-platform mobile apps from a single Dart codebase.",
    color: "#54C5F8",
  },
  {
    name: "HTML5",
    icon: "html5",
    category: "web-mobile",
    description: "Semantic structure for content on the web.",
    color: "#E34F26",
  },
  {
    name: "CSS3",
    icon: "css",
    category: "web-mobile",
    description: "Layout, motion, and visual language for the web.",
    color: "#8C5BC4",
  },

  // Databases
  {
    name: "PostgreSQL",
    icon: "postgresql",
    category: "databases",
    description: "A powerful open-source relational database.",
    color: "#4169E1",
  },
  {
    name: "Oracle",
    icon: "oracle",
    category: "databases",
    description: "Enterprise relational database systems and SQL.",
    color: "#F80000",
  },
  {
    name: "MongoDB",
    icon: "mongodb",
    category: "databases",
    description: "A document-oriented database for flexible data models.",
    color: "#47A248",
  },
  {
    name: "Cassandra",
    icon: "cassandra",
    category: "databases",
    description: "A distributed wide-column database built for scale.",
    color: "#1287B1",
  },
  {
    name: "Neo4j",
    icon: "neo4j",
    category: "databases",
    description: "A graph database for connected, relationship-first data.",
    color: "#4581C3",
  },
  {
    name: "Redis",
    icon: "redis",
    category: "databases",
    description: "An in-memory store often used for caching and fast lookups.",
    color: "#FF4438",
  },

  // Tools
  {
    name: "Cloudflare",
    icon: "cloudflare",
    category: "tools",
    description: "Edge networking, DNS, security, and developer services.",
    color: "#F38020",
  },
  {
    name: "Docker",
    icon: "docker",
    category: "tools",
    description: "Containerized environments for consistent builds and deploys.",
    color: "#2496ED",
  },
  {
    name: "Git",
    icon: "git",
    category: "tools",
    description: "Version control for tracking ideas as they evolve.",
    color: "#F05032",
  },
  {
    name: "GitHub",
    icon: "github",
    category: "tools",
    description: "Code hosting, collaboration, and project history.",
    color: "#EDEDED",
  },
];

export const skillCount = skills.length;

export function getSkillsByCategory(category: Skill["category"]): Skill[] {
  return skills.filter((skill) => skill.category === category);
}
