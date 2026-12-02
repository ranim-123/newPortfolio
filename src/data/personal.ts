export const personal = {
  name: "Ranim",
  handle: "ranim-123",
  role: "Computer Science Student & Full-Stack Developer",
  shortRole: "Full-Stack Developer",
  discipline: "Web & Mobile Development",
  tagline:
    "Building ideas, exploring technologies, and turning code into real-world projects.",
  intro:
    "CS student and full-stack developer. I treat every new technology like a side quest — learn it, build something real with it, then ship the save file.",
  bio: [
    "My favourite way to learn is by building. I explore new technologies, solve technical problems, and experiment with AI and creative programming along the way.",
    "This little pixel world is my portfolio, quest log, and workshop in one place. Pick a destination in the HUD and explore the save file.",
  ],
  status: "Exploring & building",
  classLabel: "FULL-STACK DEVELOPER",
  levelLabel: "COMPUTER SCIENCE STUDENT",
  specializationLabel: "WEB & MOBILE DEVELOPMENT",
  interests: [
    "Programming & software",
    "Web & mobile apps",
    "Artificial intelligence",
    "Creative programming",
    "Problem solving",
  ],
  currentFocus: [
    {
      title: "AI experiments",
      detail: "Exploring artificial intelligence through small apps and ideas.",
    },
    {
      title: "Low-level territory",
      detail: "Curious about C++, Assembly, and what sits beneath the abstraction.",
    },
    {
      title: "Polyglot persistence",
      detail: "Working across relational, document, graph, and key-value databases.",
    },
  ],
  traits: [
    {
      name: "Curiosity",
      description: "New tools, strange bugs, and unexplored corners.",
    },
    {
      name: "Craft",
      description: "Turning rough ideas into polished, usable interfaces.",
    },
    {
      name: "Problem solving",
      description: "Staying with the puzzle until the pieces click.",
    },
  ],
  journey: [
    {
      step: "01",
      title: "Learn",
      text: "Follow curiosity into new languages, tools, and ideas.",
    },
    {
      step: "02",
      title: "Build",
      text: "Turn concepts into working web and mobile experiences.",
    },
    {
      step: "03",
      title: "Debug",
      text: "Read the clues, trace the bug, and make it work.",
    },
    {
      step: "04",
      title: "Repeat",
      text: "Share, reflect, and choose the next quest.",
    },
  ],
} as const;

export const sections = [
  {
    id: "home",
    index: "01",
    navLabel: "SPAWN",
    label: "Spawn Point",
    href: "#home",
  },
  {
    id: "about",
    index: "02",
    navLabel: "PROFILE",
    label: "Player Profile",
    href: "#about",
  },
  {
    id: "skills",
    index: "03",
    navLabel: "SKILLS",
    label: "Inventory",
    href: "#skills",
  },
  {
    id: "projects",
    index: "04",
    navLabel: "QUESTS",
    label: "Quest Log",
    href: "#projects",
  },
  {
    id: "github",
    index: "05",
    navLabel: "GITHUB",
    label: "Developer Stats",
    href: "#github",
  },
  {
    id: "contact",
    index: "06",
    navLabel: "CONTACT",
    label: "Send Signal",
    href: "#contact",
  },
] as const;

export type SectionId = (typeof sections)[number]["id"];
