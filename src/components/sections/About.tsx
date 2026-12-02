import { Compass, Sparkles, Swords, Terminal } from "lucide-react";
import { PixelAvatar } from "@/components/illustrations/PixelAvatar";
import { PixelDecorations } from "@/components/effects/PixelDecorations";
import { PixelWindow } from "@/components/ui/PixelWindow";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { personal } from "@/data/personal";

const profileStats = [
  { label: "Class", value: personal.classLabel },
  { label: "Level", value: personal.levelLabel },
  { label: "Specialization", value: personal.specializationLabel },
  { label: "Status", value: personal.status },
];

export function About() {
  return (
    <section id="about" className="section-shell relative py-20 sm:py-24">
      <PixelDecorations />
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionTitle
            index="02"
            eyebrow="Player profile"
            title="The player behind the pixels."
            description="A computer science student who learns by building — exploring the stack from interface details down to memory and machines."
          />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <Reveal delay={0.05}>
            <PixelWindow
              title="player_profile.dat"
              titleExtra="CLASS: DEV"
              tone="violet"
              panel="raised"
              bodyClassName="p-4 sm:p-5"
              className="h-full"
            >
              <div className="profile-avatar-frame aspect-[240/280] w-full">
                <PixelAvatar />
              </div>

              <div className="mt-4 flex items-start justify-between gap-4">
                <div>
                  <p className="font-display text-[0.78rem] leading-relaxed text-ink">
                    {personal.name}
                  </p>
                  <p className="mt-2 font-terminal text-[1.02rem] leading-none tracking-[0.08em] text-plum uppercase">
                    @{personal.handle}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 border border-mint/40 bg-mint/5 px-2 py-1 font-terminal text-[0.84rem] tracking-[0.08em] text-mint uppercase">
                  <span className="status-dot" aria-hidden="true" />
                  ready
                </span>
              </div>

              <dl className="mt-5 grid grid-cols-2 gap-2 border-t border-line pt-4">
                {profileStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="border border-line/80 bg-abyss/50 px-2.5 py-2"
                  >
                    <dt className="player-stat-label">{stat.label}</dt>
                    <dd className="player-stat-value mt-1.5 text-[0.98rem]">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </PixelWindow>
          </Reveal>

          <div className="space-y-6">
            <Reveal delay={0.1}>
              <PixelWindow
                title="readme.md"
                titleExtra={<Terminal size={13} aria-hidden="true" />}
                tone="cyan"
                bodyClassName="p-4 sm:p-6"
              >
                <p className="font-terminal text-[1.12rem] leading-relaxed tracking-wide text-cyan">
                  &gt; whoami
                </p>
                <div className="mt-3 space-y-3 text-[0.98rem] leading-relaxed text-muted">
                  {personal.bio.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-4">
                  {personal.interests.map((interest) => (
                    <span key={interest} className="pixel-tag">
                      {interest}
                    </span>
                  ))}
                </div>
              </PixelWindow>
            </Reveal>

            <Reveal delay={0.15}>
              <PixelWindow
                title="active_quests.log"
                titleExtra={<Compass size={13} aria-hidden="true" />}
                tone="mint"
                bodyClassName="p-4 sm:p-5"
              >
                <ul className="space-y-3">
                  {personal.currentFocus.map((focus, index) => (
                    <li key={focus.title} className="flex gap-3">
                      <span
                        className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center border border-line bg-abyss font-terminal text-[0.82rem] text-mint"
                        aria-hidden="true"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <p className="font-terminal text-[1.08rem] leading-none tracking-wide text-ink">
                          {focus.title}
                        </p>
                        <p className="mt-1.5 text-[0.9rem] leading-relaxed text-muted">
                          {focus.detail}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </PixelWindow>
            </Reveal>
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)]">
          <Reveal delay={0.05}>
            <PixelWindow
              title="traits.equipped"
              titleExtra={<Swords size={13} aria-hidden="true" />}
              tone="gold"
              bodyClassName="p-4 sm:p-5"
              className="h-full"
            >
              <ul className="space-y-2.5">
                {personal.traits.map((trait) => (
                  <li key={trait.name} className="trait-card p-3">
                    <div className="flex items-center gap-2">
                      <Sparkles size={13} className="text-gold" aria-hidden="true" />
                      <p className="font-terminal text-[1.08rem] leading-none tracking-wide text-ink">
                        {trait.name}
                      </p>
                    </div>
                    <p className="mt-1.5 pl-5 text-[0.9rem] leading-relaxed text-muted">
                      {trait.description}
                    </p>
                  </li>
                ))}
              </ul>
            </PixelWindow>
          </Reveal>

          <Reveal delay={0.1}>
            <PixelWindow
              title="save_point_route"
              titleExtra="THE LOOP"
              tone="violet"
              bodyClassName="p-4 sm:p-6"
              className="h-full"
            >
              <ol className="grid gap-5 sm:grid-cols-2">
                {personal.journey.map((step) => (
                  <li key={step.step} className="journey-step">
                    <p className="flex items-center gap-2 font-terminal text-[1.02rem] leading-none tracking-[0.08em] text-cyan uppercase">
                      <span className="text-dim">{step.step}</span>
                      {step.title}
                    </p>
                    <p className="mt-2 text-[0.9rem] leading-relaxed text-muted">
                      {step.text}
                    </p>
                  </li>
                ))}
              </ol>
              <p className="mt-5 border-t border-line pt-3 font-terminal text-[0.9rem] tracking-[0.06em] text-dim uppercase">
                No speedrun required — just keep iterating.
              </p>
            </PixelWindow>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
