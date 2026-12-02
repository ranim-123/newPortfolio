import { ArrowUpRight, Mail } from "lucide-react";
import { BrandMark } from "@/components/ui/BrandMark";
import { GithubIcon } from "@/components/ui/GithubIcon";
import { personal, sections } from "@/data/personal";
import { githubProfileUrl, socialChannels } from "@/data/social";

const liveChannels = socialChannels.filter((channel) => Boolean(channel.href));

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative mt-8 border-t border-line bg-abyss/55">
      <div className="pixel-grid absolute inset-0 opacity-20" aria-hidden="true" />
      <div className="relative mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)_minmax(0,0.9fr)]">
          <div>
            <a
              href="#home"
              className="group inline-flex items-center gap-3"
              aria-label="Back to the top of Ranim's developer realm"
              data-sfx="click"
            >
              <span className="grid h-10 w-10 place-items-center border-2 border-cyan bg-abyss shadow-[3px_3px_0_#02020a]">
                <BrandMark className="h-6 w-6" />
              </span>
              <span>
                <span className="block font-display text-[0.6rem] leading-relaxed text-ink transition-colors group-hover:text-cyan">
                  RANIM
                </span>
                <span className="mt-1.5 block font-terminal text-[0.9rem] tracking-[0.16em] text-dim uppercase">
                  Developer realm
                </span>
              </span>
            </a>
            <p className="mt-4 max-w-sm text-[0.93rem] leading-relaxed text-muted">
              {personal.tagline}
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="pixel-tag">Next.js</span>
              <span className="pixel-tag">TypeScript</span>
              <span className="pixel-tag">Tailwind</span>
              <span className="pixel-tag">Motion</span>
            </div>
          </div>

          <div>
            <p className="font-terminal text-[0.95rem] tracking-[0.12em] text-cyan uppercase">
              Save points
            </p>
            <nav aria-label="Footer navigation" className="mt-3">
              <ul className="space-y-2">
                {sections.map((section) => (
                  <li key={section.id}>
                    <a href={section.href} className="footer-link" data-sfx="click">
                      <span className="text-[0.82rem] text-dim">{section.index}</span>
                      {section.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div>
            <p className="font-terminal text-[0.95rem] tracking-[0.12em] text-cyan uppercase">
              Channels
            </p>
            <div className="mt-3 space-y-2">
              {liveChannels.map((channel) => (
                <a
                  key={channel.id}
                  href={channel.href}
                  className="footer-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-sfx="click"
                >
                  {channel.id === "github" ? (
                    <GithubIcon size={13} />
                  ) : (
                    <Mail size={13} aria-hidden="true" />
                  )}
                  {channel.label}
                  <ArrowUpRight size={11} aria-hidden="true" />
                </a>
              ))}
              <a href="#contact" className="footer-link" data-sfx="click">
                <Mail size={13} aria-hidden="true" />
                Send a signal
              </a>
            </div>
            <p className="mt-4 font-terminal text-[0.82rem] leading-relaxed tracking-[0.03em] text-dim">
              Email and LinkedIn remain locked placeholders until real links
              are added. No invented destinations.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-5 font-terminal text-[0.84rem] tracking-[0.04em] text-dim sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {personal.name}. Hand-built pixels, real code.
          </p>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>No trackers.</span>
            <span className="text-line-bright" aria-hidden="true">
              /
            </span>
            <span>Sound optional.</span>
            <span className="text-line-bright" aria-hidden="true">
              /
            </span>
            <a
              href={githubProfileUrl}
              className="transition-colors hover:text-cyan"
              target="_blank"
              rel="noopener noreferrer"
              data-sfx="click"
            >
              GitHub
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
