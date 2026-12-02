import type {
  ContributionDay,
  GithubActivity,
  GithubOverview,
  GithubProfileData,
  GithubRepository,
} from "@/types/github";
import { githubUsername } from "@/data/social";

const GITHUB_API = "https://api.github.com";
const CONTRIBUTIONS_API = `https://github-contributions-api.jogruber.de/v4/${githubUsername}?y=last`;
const REVALIDATE_SECONDS = 3600;

type JsonRecord = Record<string, unknown>;

interface RawProfile {
  login?: unknown;
  name?: unknown;
  avatar_url?: unknown;
  bio?: unknown;
  html_url?: unknown;
  public_repos?: unknown;
  followers?: unknown;
  following?: unknown;
  created_at?: unknown;
}

interface RawRepository {
  id?: unknown;
  name?: unknown;
  description?: unknown;
  html_url?: unknown;
  homepage?: unknown;
  language?: unknown;
  stargazers_count?: unknown;
  forks_count?: unknown;
  updated_at?: unknown;
  topics?: unknown;
  fork?: unknown;
}

interface RawEvent {
  id?: unknown;
  type?: unknown;
  repo?: { name?: unknown; url?: unknown };
  payload?: JsonRecord;
  created_at?: unknown;
}

interface RawContributionResponse {
  total?: Record<string, unknown>;
  contributions?: Array<{
    date?: unknown;
    count?: unknown;
    level?: unknown;
  }>;
}

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === "object" && value !== null;
}

function getString(value: unknown): string | null {
  return typeof value === "string" ? value : null;
}

function getNumber(value: unknown, fallback = 0): number {
  return typeof value === "number" && Number.isFinite(value)
    ? value
    : fallback;
}

function githubHeaders(includeAuth = true): HeadersInit {
  const token = includeAuth ? process.env.GITHUB_TOKEN?.trim() : "";
  return {
    Accept: "application/vnd.github+json",
    "User-Agent": "ranim-portfolio",
    "X-GitHub-Api-Version": "2022-11-28",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

async function fetchJson(url: string, authenticated = true): Promise<unknown> {
  const response = await fetch(url, {
    headers: githubHeaders(authenticated),
    next: { revalidate: REVALIDATE_SECONDS },
    signal: AbortSignal.timeout(9000),
  });

  if (!response.ok) {
    throw new Error(`GitHub request failed with ${response.status}`);
  }

  return response.json();
}

function parseProfile(raw: unknown): GithubProfileData | null {
  if (!isRecord(raw)) return null;
  const profile = raw as RawProfile;

  const login = getString(profile.login);
  const avatarUrl = getString(profile.avatar_url);
  const htmlUrl = getString(profile.html_url);
  if (!login || !avatarUrl || !htmlUrl) return null;

  return {
    login,
    name: getString(profile.name),
    avatarUrl,
    bio: getString(profile.bio),
    htmlUrl,
    publicRepos: getNumber(profile.public_repos),
    followers: getNumber(profile.followers),
    following: getNumber(profile.following),
    createdAt: getString(profile.created_at) ?? "",
  };
}

function parseRepositories(raw: unknown): GithubRepository[] {
  if (!Array.isArray(raw)) return [];

  return raw
    .filter(
      (item): item is RawRepository =>
        isRecord(item) && item.fork !== true && typeof item.id === "number",
    )
    .map((item) => {
      const name = getString(item.name) ?? "untitled";
      const htmlUrl =
        getString(item.html_url) ??
        `https://github.com/${githubUsername}/${name}`;

      return {
        id: getNumber(item.id),
        name,
        description: getString(item.description),
        htmlUrl,
        homepage: getString(item.homepage) || null,
        language: getString(item.language),
        stars: getNumber(item.stargazers_count),
        forks: getNumber(item.forks_count),
        updatedAt: getString(item.updated_at) ?? "",
        topics: Array.isArray(item.topics)
          ? item.topics.filter((topic): topic is string => typeof topic === "string")
          : [],
      };
    })
    .sort(
      (a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
    )
    .slice(0, 6);
}

function activityCopy(
  type: string,
  action: string | null,
  repoName: string,
): Pick<GithubActivity, "type" | "message"> | null {
  const shortRepo = repoName.split("/")[1] ?? repoName;

  switch (type) {
    case "PushEvent":
      return { type: "push", message: `Pushed commits to ${shortRepo}` };
    case "WatchEvent":
      return { type: "star", message: `Starred ${shortRepo}` };
    case "CreateEvent":
      return {
        type: "create",
        message: `Created ${action ?? "something"} in ${shortRepo}`,
      };
    case "PullRequestEvent":
      return {
        type: "pull-request",
        message: `${capitalize(action ?? "updated")} a pull request in ${shortRepo}`,
      };
    case "IssuesEvent":
      return {
        type: "issue",
        message: `${capitalize(action ?? "updated")} an issue in ${shortRepo}`,
      };
    case "ForkEvent":
      return { type: "fork", message: `Forked ${shortRepo}` };
    case "ReleaseEvent":
      return {
        type: "release",
        message: `Published a release in ${shortRepo}`,
      };
    default:
      return null;
  }
}

function capitalize(value: string): string {
  if (!value) return value;
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function parseActivity(raw: unknown): GithubActivity[] {
  if (!Array.isArray(raw)) return [];

  const events: GithubActivity[] = [];

  for (const item of raw as RawEvent[]) {
    if (!isRecord(item)) continue;
    const rawId = item.id;
    const type = getString(item.type);
    const repo = isRecord(item.repo) ? item.repo : null;
    const repoName = repo ? getString(repo.name) : null;
    const createdAt = getString(item.created_at);

    if (
      (typeof rawId !== "string" && typeof rawId !== "number") ||
      !type ||
      !repoName ||
      !createdAt
    ) {
      continue;
    }

    const payload = isRecord(item.payload) ? item.payload : {};
    const action =
      type === "CreateEvent"
        ? getString(payload.ref_type)
        : getString(payload.action);
    const copy = activityCopy(type, action, repoName);
    if (!copy) continue;

    events.push({
      id: String(rawId),
      repo: repoName,
      repoUrl: `https://github.com/${repoName}`,
      createdAt,
      ...copy,
    });

    if (events.length >= 5) break;
  }

  return events;
}

function parseContributions(raw: unknown): GithubOverview["contributions"] {
  if (!isRecord(raw)) return null;
  const response = raw as RawContributionResponse;
  if (!Array.isArray(response.contributions)) return null;

  const days: ContributionDay[] = [];

  for (const item of response.contributions) {
    if (!isRecord(item)) continue;
    const date = getString(item.date);
    if (!date) continue;
    const count = Math.max(0, Math.round(getNumber(item.count)));
    const rawLevel = Math.round(getNumber(item.level));
    const level = Math.min(4, Math.max(0, rawLevel)) as ContributionDay["level"];
    days.push({ date, count, level });
  }

  days.sort((a, b) => a.date.localeCompare(b.date));
  if (days.length === 0) return null;

  const totalFromResponse =
    response.total && typeof response.total.lastYear === "number"
      ? response.total.lastYear
      : null;
  const total =
    totalFromResponse ??
    days.reduce((sum, day) => sum + day.count, 0);

  const weeks: ContributionDay[][] = [];
  for (let index = 0; index < days.length; index += 7) {
    weeks.push(days.slice(index, index + 7));
  }

  return {
    days,
    total,
    weeks,
    sourceUrl: CONTRIBUTIONS_API,
  };
}

export async function getGithubOverview(): Promise<GithubOverview | null> {
  const [profileResult, reposResult, eventsResult, contributionsResult] =
    await Promise.allSettled([
      fetchJson(`${GITHUB_API}/users/${githubUsername}`),
      fetchJson(
        `${GITHUB_API}/users/${githubUsername}/repos?per_page=100&sort=pushed`,
      ),
      fetchJson(`${GITHUB_API}/users/${githubUsername}/events/public?per_page=20`),
      fetchJson(CONTRIBUTIONS_API, false),
    ]);

  const profile =
    profileResult.status === "fulfilled"
      ? parseProfile(profileResult.value)
      : null;

  if (!profile) return null;

  return {
    profile,
    repositories:
      reposResult.status === "fulfilled"
        ? parseRepositories(reposResult.value)
        : [],
    activity:
      eventsResult.status === "fulfilled"
        ? parseActivity(eventsResult.value)
        : [],
    contributions:
      contributionsResult.status === "fulfilled"
        ? parseContributions(contributionsResult.value)
        : null,
    fetchedAt: new Date().toISOString(),
  };
}
