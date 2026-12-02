export type ProjectStatus = "live" | "source" | "experiment";

export type ProjectArtVariant =
  | "chat"
  | "portfolio"
  | "audio"
  | "bot"
  | "license"
  | "pharma"
  | "event";

export interface Project {
  id: string;
  quest: string;
  title: string;
  subtitle: string;
  description: string;
  details: string[];
  tech: string[];
  repoUrl: string;
  repoName: string;
  liveUrl?: string;
  status: ProjectStatus;
  statusLabel: string;
  year: string;
  art: ProjectArtVariant;
  /** False when the repository is part of a team workspace or is not publicly reachable. */
  repoVerified?: boolean;
}
