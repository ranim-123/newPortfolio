export interface GithubProfileData {
  login: string;
  name: string | null;
  avatarUrl: string;
  bio: string | null;
  htmlUrl: string;
  publicRepos: number;
  followers: number;
  following: number;
  createdAt: string;
}

export interface GithubRepository {
  id: number;
  name: string;
  description: string | null;
  htmlUrl: string;
  homepage: string | null;
  language: string | null;
  stars: number;
  forks: number;
  updatedAt: string;
  topics: string[];
}

export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

export interface GithubActivity {
  id: string;
  type:
    | "push"
    | "star"
    | "create"
    | "pull-request"
    | "issue"
    | "fork"
    | "release"
    | "other";
  repo: string;
  repoUrl: string;
  message: string;
  createdAt: string;
}

export interface GithubOverview {
  profile: GithubProfileData;
  repositories: GithubRepository[];
  contributions: {
    days: ContributionDay[];
    total: number;
    weeks: ContributionDay[][];
    sourceUrl: string;
  } | null;
  activity: GithubActivity[];
  fetchedAt: string;
}
