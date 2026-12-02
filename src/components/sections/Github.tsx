import Image from "next/image";
import {
  Activity,
  CalendarDays,
  CircleDot,
  ExternalLink,
  FolderGit2,
  GitBranch,
  GitFork,
  GitPullRequest,
  Star,
  Tag,
  Users,
  type LucideIcon,
} from "lucide-react";
import type {
  ContributionDay,
  GithubActivity,
  GithubOverview,
} from "@/types/github";
import { GithubIcon } from "@/components/ui/GithubIcon";
import { PixelWindow } from "@/components/ui/PixelWindow";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { githubProfileUrl, githubUsername } from "@/data/social";
import { formatMonthYear, formatShortDate } from "@/lib/utils";

const LEVEL_COLORS = [
  "#141628",
  "#233c51",
  "#2f6575",
  "#4a9aaa",
  "#67e8a5",
] as const;

const LANGUAGE_COLORS: Record<string, string> = {
  TypeScript: "#3178C6",
  JavaScript: "#F1E05A",
  HTML: "#E34F26",
  CSS: "#8C5BC4",
  EJS: "#A91E50",
  Python: "#3572A5",
  PHP: "#4F5D95",
  Dart: "#00B4AB",
  Java: "#B07219",
  "C++": "#F34B7D",
  Assembly: "#6E4C13",
  Nix: "#7E7EFF",
};

const ACTIVITY_ICONS: Record<GithubActivity["type"], LucideIcon> = {
  push: GitBranch,
  star: Star,
  create: FolderGit2,
  "pull-request": GitPullRequest,
  issue: CircleDot,
  fork: GitFork,
  release: Tag,
  other: Activity,
};

function dateRange(days: ContributionDay[]) {
  if (days.length === 0) return "the last year";
  const formatter = new Intl.DateTimeFormat("en", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
  const first = formatter.format(new Date(`${days[0].date}T00:00:00Z`));
  const last = formatter.format(
    new Date(`${days[days.length - 1].date}T00:00:00Z`),
  );
  return `${first} – ${last}`;
}

function ContributionGraph({
  contributions,
}: {
  contributions: NonNullable<GithubOverview["contributions"]>;
}) {
  const { days, weeks, total, sourceUrl } = contributions;
  const range = dateRange(days);

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-terminal text-[1.05rem] tracking-[0.08em] text-cyan uppercase">
            Contribution field
          </p>
          <p className="mt-1 font-terminal text-[0.9rem] tracking-[0.04em] text-dim uppercase">
            {range}
          </p>
        </div>
        <p className="font-terminal text-[1.05rem] tracking-[0.06em] text-ink">
          <span className="text-2xl text-mint">{total}</span>{" "}
          <span className="text-[0.9rem] text-dim uppercase">
            contributions
          </span>
        </p>
      </div>

      <div className="mt-4 overflow-x-auto pb-2">
        <div
          className="contribution-grid"
          role="img"
          aria-label={`GitHub contribution activity: ${total} contributions in ${range}.`}
        >
          {weeks.flatMap((week) =>
            week.map((day) => (
              <span
                key={day.date}
                className="contribution-day"
                style={{ backgroundColor: LEVEL_COLORS[day.level] }}
                title={`${day.count} contribution${day.count === 1 ? "" : "s"} on ${day.date}`}
                aria-hidden="true"
              />
            )),
          )}
        </div>
      </div>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 font-terminal text-[0.82rem] tracking-[0.05em] text-dim uppercase">
          <span>Less</span>
          {LEVEL_COLORS.map((color, index) => (
            <span
              key={color}
              className="h-2.5 w-2.5"
              style={{ backgroundColor: color }}
              aria-hidden="true"
              title={`Level ${index}`}
            />
          ))}
          <span>More</span>
        </div>
        <a
          href={sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-terminal text-[0.86rem] tracking-[0.05em] text-dim uppercase transition-colors hover:text-cyan"
          data-sfx="click"
        >
          Contribution source
          <ExternalLink size={11} aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

function GithubProfileCard({ data }: { data: GithubOverview }) {
  const { profile, contributions } = data;
  const displayName = profile.name?.trim() || profile.login;

  return (
    <PixelWindow
      title="player_identity.json"
      titleExtra={<GithubIcon size={13} aria-hidden="true" />}
      tone="cyan"
      panel="raised"
      bodyClassName="p-4 sm:p-5"
      fill={false}
    >
      <div className="flex items-start gap-4">
        <div className="github-avatar-frame h-[5.25rem] w-[5.25rem] shrink-0">
          <Image
            src={profile.avatarUrl}
            alt={`${displayName}'s GitHub avatar`}
            width={84}
            height={84}
            className="image-pixelated h-full w-full object-cover"
          />
        </div>
        <div className="min-w-0">
          <p className="font-display text-[0.72rem] leading-relaxed text-ink">
            {displayName}
          </p>
          <p className="mt-2 font-terminal text-[1.02rem] leading-none tracking-[0.08em] text-cyan">
            @{profile.login}
          </p>
          <p className="mt-2 flex items-center gap-1.5 font-terminal text-[0.86rem] tracking-[0.04em] text-dim uppercase">
            <CalendarDays size={11} aria-hidden="true" />
            joined {formatMonthYear(profile.createdAt)}
          </p>
        </div>
      </div>

      {profile.bio ? (
        <p className="mt-4 border-t border-line pt-3 text-[0.92rem] leading-relaxed text-muted">
          {profile.bio}
        </p>
      ) : null}

      <dl className="mt-4 grid grid-cols-2 gap-2">
        <div className="github-stat">
          <dd className="github-stat-value">{profile.publicRepos}</dd>
          <dt className="github-stat-label">Public repos</dt>
        </div>
        <div className="github-stat">
          <dd className="github-stat-value">{profile.followers}</dd>
          <dt className="github-stat-label">Followers</dt>
        </div>
        <div className="github-stat">
          <dd className="github-stat-value">{profile.following}</dd>
          <dt className="github-stat-label">Following</dt>
        </div>
        <div className="github-stat">
          <dd className="github-stat-value">
            {contributions ? contributions.total : "—"}
          </dd>
          <dt className="github-stat-label">Contributions</dt>
        </div>
      </dl>

      <a
        href={profile.htmlUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex items-center gap-2 font-terminal text-[0.94rem] tracking-[0.06em] text-muted uppercase transition-colors hover:text-cyan"
        data-sfx="click"
      >
        Open GitHub profile
        <ExternalLink size={12} aria-hidden="true" />
      </a>
    </PixelWindow>
  );
}

export function Github({ data }: { data: GithubOverview | null }) {
  return (
    <section id="github" className="section-shell relative py-20 sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionTitle
            index="05"
            eyebrow="Mainframe"
            title="Live signals from GitHub."
            description="Profile, repository, event, and contribution data pulled from the GitHub API. If the mainframe is unavailable, this section says so instead of inventing numbers."
          />
        </Reveal>

        {!data ? (
          <Reveal delay={0.06} className="mt-12">
            <PixelWindow
              title="mainframe_connection.log"
              titleExtra="NO SIGNAL"
              tone="gold"
              bodyClassName="p-5 sm:p-7"
            >
              <div className="mx-auto max-w-2xl text-center">
                <span className="mx-auto grid h-14 w-14 place-items-center border-2 border-gold/50 bg-gold/5 text-gold">
                  <GithubIcon size={25} aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-display text-[0.8rem] leading-relaxed text-ink">
                  GitHub did not answer this time.
                </h3>
                <p className="mt-3 text-[0.96rem] leading-relaxed text-muted">
                  The public API may be rate-limited or temporarily unreachable.
                  No fallback statistics have been invented. The profile link
                  below is still live.
                </p>
                <div className="mx-auto mt-5 max-w-md border border-line bg-abyss/70 p-3 text-left font-terminal text-[0.94rem] leading-relaxed tracking-[0.03em] text-dim">
                  <p>&gt; GET /users/{githubUsername}</p>
                  <p className="text-gold">&gt; connection unavailable</p>
                  <p className="text-mint">&gt; manual route recommended</p>
                </div>
                <a
                  href={githubProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pixel-btn mt-5"
                  data-variant="ghost"
                  data-size="sm"
                  data-sfx="click"
                >
                  <GithubIcon size={14} aria-hidden="true" />
                  <span>Visit github.com/{githubUsername}</span>
                  <ExternalLink size={12} aria-hidden="true" />
                </a>
              </div>
            </PixelWindow>
          </Reveal>
        ) : (
          <>
            <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,0.73fr)_minmax(0,1.27fr)] lg:items-start">
              <Reveal delay={0.05} className="min-w-0 lg:sticky lg:top-24">
                <GithubProfileCard data={data} />
              </Reveal>

              <div className="min-w-0 space-y-6">
                <Reveal delay={0.1}>
                  <PixelWindow
                    title="commit_activity.bin"
                    titleExtra="PUBLIC DATA"
                    tone="mint"
                    bodyClassName="p-4 sm:p-5"
                  >
                    {data.contributions ? (
                      <ContributionGraph contributions={data.contributions} />
                    ) : (
                      <p className="font-terminal text-[1rem] leading-relaxed tracking-wide text-muted">
                        Contribution data was not returned. The rest of the
                        GitHub signals below are still real API values.
                      </p>
                    )}
                  </PixelWindow>
                </Reveal>

                <Reveal delay={0.14}>
                  <PixelWindow
                    title="public_repositories/"
                    titleExtra={<FolderGit2 size={13} aria-hidden="true" />}
                    tone="violet"
                    bodyClassName="p-4 sm:p-5"
                  >
                    {data.repositories.length > 0 ? (
                      <div className="grid gap-3 sm:grid-cols-2">
                        {data.repositories.map((repo) => (
                          <a
                            key={repo.id}
                            href={repo.htmlUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="repo-card group"
                            data-sfx="click"
                          >
                            <div>
                              <div className="flex items-start justify-between gap-2">
                                <p className="min-w-0 break-all font-terminal text-[1.12rem] leading-tight tracking-[0.03em] text-ink transition-colors group-hover:text-cyan">
                                  {repo.name}
                                </p>
                                <ExternalLink
                                  size={12}
                                  aria-hidden="true"
                                  className="mt-1 shrink-0 text-dim transition-colors group-hover:text-cyan"
                                />
                              </div>
                              <p className="mt-2 line-clamp-2 text-[0.86rem] leading-relaxed text-muted">
                                {repo.description ?? "No description provided."}
                              </p>
                            </div>
                            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-2.5 font-terminal text-[0.83rem] tracking-[0.04em] text-dim uppercase">
                              <span className="flex items-center gap-3">
                                {repo.language ? (
                                  <span className="flex items-center gap-1.5">
                                    <span
                                      className="h-1.5 w-1.5"
                                      style={{
                                        backgroundColor:
                                          LANGUAGE_COLORS[repo.language] ??
                                          "#8B5CF6",
                                      }}
                                      aria-hidden="true"
                                    />
                                    {repo.language}
                                  </span>
                                ) : (
                                  <span>No language</span>
                                )}
                                <span className="flex items-center gap-1">
                                  <Star size={10} aria-hidden="true" />
                                  {repo.stars}
                                </span>
                                <span className="flex items-center gap-1">
                                  <GitFork size={10} aria-hidden="true" />
                                  {repo.forks}
                                </span>
                              </span>
                              <span>{formatShortDate(repo.updatedAt)}</span>
                            </div>
                          </a>
                        ))}
                      </div>
                    ) : (
                      <p className="font-terminal text-[1rem] leading-relaxed tracking-wide text-muted">
                        No public repositories were returned by the API.
                      </p>
                    )}
                  </PixelWindow>
                </Reveal>

                <Reveal delay={0.18}>
                  <PixelWindow
                    title="recent_events.log"
                    titleExtra={<Activity size={13} aria-hidden="true" />}
                    tone="gold"
                    bodyClassName="p-4 sm:p-5"
                  >
                    {data.activity.length > 0 ? (
                      <ul>
                        {data.activity.map((event) => {
                          const Icon = ACTIVITY_ICONS[event.type] ?? Activity;
                          return (
                            <li
                              key={event.id}
                              className="activity-item flex items-start gap-3 py-2.5 first:pt-0 last:pb-0"
                            >
                              <span
                                className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center border border-line bg-abyss text-cyan"
                                aria-hidden="true"
                              >
                                <Icon size={13} />
                              </span>
                              <div className="min-w-0 flex-1">
                                <p className="text-[0.9rem] leading-snug text-muted">
                                  {event.message}
                                </p>
                                <a
                                  href={event.repoUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="mt-1 inline-flex items-center gap-1 font-terminal text-[0.82rem] tracking-[0.04em] text-dim transition-colors hover:text-cyan"
                                  data-sfx="click"
                                >
                                  {event.repo}
                                  <ExternalLink size={9} aria-hidden="true" />
                                </a>
                              </div>
                              <span className="shrink-0 font-terminal text-[0.82rem] tracking-[0.04em] text-dim uppercase">
                                {formatShortDate(event.createdAt)}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    ) : (
                      <p className="font-terminal text-[1rem] leading-relaxed tracking-wide text-muted">
                        No recent public events were returned by the API.
                      </p>
                    )}
                  </PixelWindow>
                </Reveal>
              </div>
            </div>

            <Reveal delay={0.08} className="mt-6">
              <div className="flex flex-col gap-2 border border-line bg-panel/40 px-4 py-3 font-terminal text-[0.88rem] tracking-[0.05em] text-dim uppercase sm:flex-row sm:items-center sm:justify-between">
                <span className="flex items-center gap-2">
                  <Users size={13} aria-hidden="true" />
                  Public data only · fetched from the GitHub API
                </span>
                <span>
                  Snapshot: {formatMonthYear(data.fetchedAt)} · refreshes with
                  the server cache
                </span>
              </div>
            </Reveal>
          </>
        )}
      </div>
    </section>
  );
}
