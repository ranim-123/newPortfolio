import { ArrowDown, ArrowUpRight, ScrollText, UserRound } from "lucide-react";
import { FloatingObjects } from "@/components/effects/FloatingObjects";
import { PixelCompanion } from "@/components/illustrations/PixelCompanion";
import { HeroScene } from "@/components/sections/HeroScene";
import { Reveal } from "@/components/ui/Reveal";
import { personal } from "@/data/personal";

const stats = [
  { label: "Class", value: "Full-Stack" },
  { label: "Level", value: "CS Student" },
  { label: "Status", value: personal.status, live: true },
];

export function Hero() {
  return (
    <section
      id="home"
      className="hero-section section-shell relative overflow-hidden pb-16 pt-12 sm:pb-20 sm:pt-16 lg:pb-24 lg:pt-20"
    >
      <div className="hero-orb" aria-hidden="true" />
      <div className="hero-scanline" aria-hidden="true" />
      <div className="hero-floor" aria-hidden="true" />
      <FloatingObjects className="opacity-70" />

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-[minmax(0,1fr)] gap-12 px-4 sm:px-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-10 lg:px-8">
        <Reveal className="relative z-10 min-w-0 max-w-2xl">
          <div className="flex items-center gap-3">
            <p className="pixel-kicker">Spawn point · player 01</p>
            <PixelCompanion className="-my-2 shrink-0" />
          </div>

          <h1 className="hero-title mt-6 text-ink">
            <span className="text-gradient-soft block">RANIM</span>
            <span className="mt-5 block font-terminal text-[clamp(1.15rem,2.8vw,1.7rem)] font-normal leading-none tracking-[0.2em] text-plum">
              LEARN. BUILD. SHIP.
            </span>
          </h1>

          <p className="hero-role mt-6">{personal.role}</p>

          <p className="mt-5 max-w-xl text-[1rem] leading-relaxed text-muted sm:text-[1.05rem]">
            {personal.intro}
          </p>

          <div className="mt-8 grid max-w-md grid-cols-1 gap-3 sm:grid-cols-2">
            <a
              href="#projects"
              className="pixel-btn w-full"
              data-variant="primary"
              data-size="md"
              data-sfx="open"
            >
              <ScrollText size={14} aria-hidden="true" />
              <span>Enter quest log</span>
              <ArrowDown size={13} aria-hidden="true" />
            </a>
            <a
              href="#about"
              className="pixel-btn w-full"
              data-variant="ghost"
              data-size="md"
              data-sfx="click"
            >
              <UserRound size={14} aria-hidden="true" />
              <span>Player profile</span>
            </a>
          </div>
          <a
            href="#contact"
            className="group mt-4 inline-flex items-center gap-2 px-1 py-2 font-terminal text-[1.02rem] tracking-[0.08em] text-dim uppercase transition-colors hover:text-cyan"
            data-sfx="click"
          >
            Send a signal
            <ArrowUpRight
              size={13}
              aria-hidden="true"
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>

          <dl className="mt-9 grid max-w-lg grid-cols-2 gap-2 sm:grid-cols-3">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="border border-line bg-panel/55 px-3 py-2.5 backdrop-blur-sm"
              >
                <dt className="font-terminal text-[0.82rem] tracking-[0.11em] text-dim uppercase">
                  {stat.label}
                </dt>
                <dd className="mt-1 flex items-center gap-2 font-terminal text-[1.05rem] tracking-wide text-ink">
                  {stat.live ? (
                    <span className="status-dot shrink-0" aria-hidden="true" />
                  ) : null}
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-9 flex items-center gap-3">
            <span className="scroll-cue">
              <span className="scroll-cue-box" aria-hidden="true">
                <ArrowDown size={12} />
              </span>
              Scroll to explore the realm
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.12} y={30} className="relative z-10 min-w-0">
          <div className="mb-3 flex items-center justify-between gap-3 font-terminal text-[0.9rem] tracking-[0.08em] text-dim uppercase">
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 bg-cyan" aria-hidden="true" />
              The developer room
            </span>
            <span className="text-cyan/80">save 01 · live</span>
          </div>

          <HeroScene />

          <div className="mx-auto mt-4 flex max-w-[44rem] flex-wrap items-center justify-between gap-2 font-terminal text-[0.88rem] tracking-[0.08em] text-dim uppercase">
            <span>Two sprites are clickable</span>
            <span className="flex items-center gap-1.5">
              <span className="inline-block h-1.5 w-1.5 bg-mint" aria-hidden="true" />
              Sound off by default
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
