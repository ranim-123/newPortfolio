"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  CalendarDays,
  ExternalLink,
  ScrollText,
  X,
} from "lucide-react";
import { GithubIcon } from "@/components/ui/GithubIcon";
import { ProjectArt } from "@/components/projects/ProjectArt";
import { Modal } from "@/components/ui/Modal";
import { PixelButton } from "@/components/ui/PixelButton";
import { PixelWindow } from "@/components/ui/PixelWindow";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { projects } from "@/data/projects";

export function Projects() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const activeProject = projects.find((project) => project.id === activeId) ?? null;

  return (
    <section id="projects" className="section-shell relative py-20 sm:py-24">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionTitle
            index="04"
            eyebrow="Quest log"
            title="Quests completed. More loading."
            description="Real team builds and repositories, presented with source-backed notes instead of invented metrics. Open a quest to inspect the stack, repository, and what is verifiable."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal
              key={project.id}
              delay={Math.min(index * 0.06, 0.2)}
              className="h-full"
            >
              <div className="quest-card group relative h-full">
                <PixelWindow
                  title={`${project.quest.toLowerCase().replace(" ", "_")}.log`}
                  titleExtra={
                    <span className="flex items-center gap-2">
                      <span className={`quest-status`} data-status={project.status}>
                        {project.statusLabel}
                      </span>
                      <span className="hidden sm:inline">{project.year}</span>
                    </span>
                  }
                  tone={
                    project.status === "live"
                      ? "mint"
                      : project.status === "source"
                        ? "cyan"
                        : "gold"
                  }
                  panel="raised"
                  bodyClassName="flex flex-col p-3 sm:p-4"
                  className="h-full"
                >
                  <div className="project-art-stage">
                    <ProjectArt variant={project.art} />
                    <span className="absolute bottom-2 right-2 z-10 border border-line-bright bg-abyss/90 px-2 py-1 font-terminal text-[0.78rem] tracking-[0.08em] text-cyan uppercase">
                      {project.repoVerified === false ? "team quest" : "repo verified"}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col px-1 pb-1 pt-4">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="font-display text-[0.72rem] leading-relaxed text-ink">
                          {project.title}
                        </p>
                        <p className="mt-2 font-terminal text-[1.02rem] leading-tight tracking-wide text-plum">
                          {project.subtitle}
                        </p>
                      </div>
                      <span className="font-terminal text-[0.86rem] tracking-[0.08em] text-dim uppercase">
                        {project.year}
                      </span>
                    </div>

                    <p className="mt-3 text-[0.93rem] leading-relaxed text-muted">
                      {project.description}
                    </p>

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.length > 0 ? (
                          project.tech.map((tech) => (
                            <span key={tech} className="pixel-tag">
                              {tech}
                            </span>
                          ))
                        ) : (
                          <span className="pixel-tag">Language not detected</span>
                        )}
                      </div>
                      <span className="quest-open shrink-0">
                        Open quest
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </PixelWindow>
                <button
                  type="button"
                  className="absolute inset-0 z-20 h-full w-full"
                  onClick={() => setActiveId(project.id)}
                  aria-haspopup="dialog"
                  aria-label={`Open details for ${project.title}`}
                  data-sfx="open"
                />
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.12} className="mt-6">
          <div className="flex flex-col gap-2 border border-line bg-panel/40 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-center gap-2 font-terminal text-[0.94rem] tracking-[0.05em] text-muted uppercase">
              <ScrollText size={13} className="text-cyan" aria-hidden="true" />
              Sourced from real GitHub repositories
            </p>
            <p className="font-terminal text-[0.88rem] tracking-[0.04em] text-dim uppercase">
              Some team repos may require access.
            </p>
          </div>
        </Reveal>
      </div>

      <Modal
        open={Boolean(activeProject)}
        onClose={() => setActiveId(null)}
        labelledBy="project-modal-title"
        className="project-modal"
      >
        {activeProject ? (
          <PixelWindow
            title={`${activeProject.quest.toLowerCase().replace(" ", "_")}.details`}
            titleExtra={
              <button
                type="button"
                className="grid h-7 w-7 place-items-center border border-line text-dim transition-colors hover:border-cyan hover:text-cyan"
                onClick={() => setActiveId(null)}
                aria-label="Close project details"
                data-sfx="close"
              >
                <X size={14} aria-hidden="true" />
              </button>
            }
            tone={activeProject.status === "live" ? "mint" : "cyan"}
            panel="raised"
            bodyClassName="max-h-[calc(88svh-3.2rem)] overflow-y-auto p-4 sm:p-6"
          >
            <div className="project-art-stage">
              <ProjectArt variant={activeProject.art} />
            </div>

            <div className="mt-5 flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3
                  id="project-modal-title"
                  className="font-display text-[0.95rem] leading-relaxed text-ink sm:text-[1.1rem]"
                >
                  {activeProject.title}
                </h3>
                <p className="mt-2 font-terminal text-[1.08rem] leading-tight tracking-wide text-plum">
                  {activeProject.subtitle}
                </p>
              </div>
              <span
                className="quest-status shrink-0"
                data-status={activeProject.status}
              >
                {activeProject.statusLabel}
              </span>
            </div>

            <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(14rem,0.85fr)]">
              <div>
                <p className="text-[0.96rem] leading-relaxed text-muted">
                  {activeProject.description}
                </p>

                <h4 className="mt-5 font-terminal text-[1.02rem] tracking-[0.08em] text-cyan uppercase">
                  Field notes
                </h4>
                <ul className="mt-2.5 space-y-2">
                  {activeProject.details.map((detail) => (
                    <li key={detail} className="flex gap-2.5 text-[0.92rem] leading-relaxed text-muted">
                      <span
                        className="mt-[0.42rem] h-1.5 w-1.5 shrink-0 bg-cyan"
                        aria-hidden="true"
                      />
                      {detail}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4 border-t border-line pt-4 lg:border-l lg:border-t-0 lg:pl-5 lg:pt-0">
                <div>
                  <h4 className="font-terminal text-[1rem] tracking-[0.08em] text-cyan uppercase">
                    Stack
                  </h4>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {activeProject.tech.length > 0 ? (
                      activeProject.tech.map((tech) => (
                        <span key={tech} className="pixel-tag">
                          {tech}
                        </span>
                      ))
                    ) : (
                      <span className="pixel-tag">Not detected by GitHub</span>
                    )}
                  </div>
                </div>

                <div>
                  <h4 className="font-terminal text-[1rem] tracking-[0.08em] text-cyan uppercase">
                    Repository
                  </h4>
                  <p className="mt-1.5 break-all font-terminal text-[0.98rem] tracking-wide text-muted">
                    {activeProject.repoName}
                  </p>
                  {activeProject.repoVerified === false ? (
                    <p className="mt-1.5 font-terminal text-[0.88rem] leading-snug tracking-[0.03em] text-gold uppercase">
                      Team workspace — access may be limited.
                    </p>
                  ) : null}
                </div>

                <div className="flex items-center gap-2 font-terminal text-[0.92rem] tracking-[0.04em] text-dim uppercase">
                  <CalendarDays size={13} aria-hidden="true" />
                  Quest year: {activeProject.year}
                </div>

                <div className="flex flex-col gap-2 pt-1">
                  <PixelButton
                    href={activeProject.repoUrl}
                    external
                    size="sm"
                    variant="ghost"
                    icon={<GithubIcon size={14} />}
                    sfx="click"
                  >
                    View repository
                  </PixelButton>
                  {activeProject.liveUrl ? (
                    <PixelButton
                      href={activeProject.liveUrl}
                      external
                      size="sm"
                      variant="primary"
                      icon={<ExternalLink size={14} aria-hidden="true" />}
                      sfx="click"
                    >
                      Visit live build
                    </PixelButton>
                  ) : null}
                </div>
              </div>
            </div>

            <p className="mt-5 border-t border-line pt-3 font-terminal text-[0.88rem] tracking-[0.04em] text-dim uppercase">
              Details are based on the public repository and verified deployment
              links. Edit the quest data in src/data/projects.ts.
            </p>
          </PixelWindow>
        ) : null}
      </Modal>
    </section>
  );
}
