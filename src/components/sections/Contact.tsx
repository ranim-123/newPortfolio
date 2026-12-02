import {
  ArrowUpRight,
  Link2,
  Lock,
  Mail,
  Radio,
  ShieldCheck,
} from "lucide-react";
import { PixelDecorations } from "@/components/effects/PixelDecorations";
import { GithubIcon } from "@/components/ui/GithubIcon";
import { PixelWindow } from "@/components/ui/PixelWindow";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { ContactForm } from "@/components/sections/ContactForm";
import { personal } from "@/data/personal";
import { socialChannels, type SocialChannel } from "@/data/social";

const channelIcons = {
  github: GithubIcon,
  email: Mail,
  linkedin: Link2,
} as const;

function ChannelRow({ channel }: { channel: SocialChannel }) {
  const Icon = channelIcons[channel.id];
  const live = Boolean(channel.href);

  const content = (
    <>
      <span
        className={`grid h-9 w-9 shrink-0 place-items-center border ${
          live
            ? "border-line bg-abyss text-cyan"
            : "border-line/70 bg-abyss/50 text-dim"
        }`}
        aria-hidden="true"
      >
        <Icon size={15} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-center gap-2">
          <span className="font-terminal text-[1.06rem] leading-none tracking-[0.06em] text-ink">
            {channel.label}
          </span>
          {live ? (
            <span className="border border-mint/40 bg-mint/5 px-1.5 py-0.5 font-terminal text-[0.72rem] tracking-[0.08em] text-mint uppercase">
              live
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 border border-line px-1.5 py-0.5 font-terminal text-[0.72rem] tracking-[0.08em] text-dim uppercase">
              <Lock size={8} aria-hidden="true" />
              placeholder
            </span>
          )}
        </span>
        <span className="mt-1 block truncate font-terminal text-[0.92rem] tracking-[0.03em] text-plum">
          {channel.handle}
        </span>
        <span className="mt-1 block text-[0.84rem] leading-relaxed text-dim">
          {channel.description}
        </span>
      </span>
      {live ? (
        <ArrowUpRight
          size={14}
          className="mt-1 shrink-0 text-dim"
          aria-hidden="true"
        />
      ) : (
        <Lock size={13} className="mt-1 shrink-0 text-dim" aria-hidden="true" />
      )}
    </>
  );

  if (live) {
    return (
      <a
        href={channel.href}
        target="_blank"
        rel="noopener noreferrer"
        className="channel-row"
        data-sfx="click"
      >
        {content}
      </a>
    );
  }

  return (
    <div className="channel-row" data-locked="true">
      {content}
    </div>
  );
}

export function Contact() {
  return (
    <section id="contact" className="section-shell relative py-20 sm:py-24">
      <PixelDecorations />
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionTitle
            index="06"
            eyebrow="Send signal"
            title="Open a channel."
            description="Have a project, a question, or a quest worth discussing? Send a message through the relay. No fake success states, no hidden trackers."
          />
        </Reveal>

        <div className="mt-12 grid items-start gap-6 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
          <Reveal delay={0.05}>
            <PixelWindow
              title="send_signal.form"
              titleExtra={
                <span className="flex items-center gap-1.5">
                  <Radio size={12} aria-hidden="true" />
                  ENCRYPTED RELAY
                </span>
              }
              tone="cyan"
              panel="raised"
              bodyClassName="p-4 sm:p-6"
            >
              <div className="mb-5 flex items-center gap-3 border-b border-line pb-4">
                <span className="mailbox-glow grid h-11 w-11 shrink-0 place-items-center border border-line bg-abyss text-cyan">
                  <Mail size={20} aria-hidden="true" />
                </span>
                <div>
                  <p className="font-terminal text-[1.05rem] tracking-[0.06em] text-ink uppercase">
                    Direct transmission
                  </p>
                  <p className="mt-1 text-[0.88rem] leading-relaxed text-dim">
                    Delivered server-side through Resend. Your address is only
                    used to reply.
                  </p>
                </div>
              </div>

              <ContactForm />
            </PixelWindow>
          </Reveal>

          <div className="space-y-6">
            <Reveal delay={0.1}>
              <PixelWindow
                title="direct_channels.cfg"
                titleExtra="HANDLE WITH CARE"
                tone="violet"
                bodyClassName="p-4 sm:p-5"
              >
                <div className="space-y-2.5">
                  {socialChannels.map((channel) => (
                    <ChannelRow key={channel.id} channel={channel} />
                  ))}
                </div>

                <p className="mt-4 border-t border-line pt-3 font-terminal text-[0.86rem] leading-relaxed tracking-[0.03em] text-dim">
                  Locked channels are intentional placeholders. No destination
                  is invented. Ranim can fill them in src/data/social.ts.
                </p>
              </PixelWindow>
            </Reveal>

            <Reveal delay={0.15}>
              <PixelWindow
                title="signal_status.txt"
                titleExtra={<ShieldCheck size={13} aria-hidden="true" />}
                tone="mint"
                bodyClassName="p-4 sm:p-5"
              >
                <dl className="space-y-3">
                  <div className="flex items-start justify-between gap-4 border-b border-line/70 pb-2.5">
                    <dt className="player-stat-label">Player</dt>
                    <dd className="text-right font-terminal text-[1rem] text-ink">
                      {personal.name}
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-4 border-b border-line/70 pb-2.5">
                    <dt className="player-stat-label">Status</dt>
                    <dd className="flex items-center gap-2 text-right font-terminal text-[1rem] text-mint">
                      <span className="status-dot" aria-hidden="true" />
                      {personal.status}
                    </dd>
                  </div>
                  <div className="flex items-start justify-between gap-4">
                    <dt className="player-stat-label">Response</dt>
                    <dd className="text-right font-terminal text-[1rem] text-muted">
                      When time allows
                    </dd>
                  </div>
                </dl>

                <p className="mt-4 border-t border-line pt-3 text-[0.86rem] leading-relaxed text-dim">
                  This portfolio does not promise a response time. It does
                  promise that a successful transmission is real.
                </p>
              </PixelWindow>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="relative overflow-hidden border-2 border-line bg-panel/50 p-4">
                <div
                  className="absolute inset-0 opacity-40"
                  aria-hidden="true"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(94,231,255,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(94,231,255,.08) 1px, transparent 1px)",
                    backgroundSize: "18px 18px",
                  }}
                />
                <div className="relative flex items-center gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center border border-cyan/40 bg-cyan/5 text-cyan">
                    <Radio size={17} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-terminal text-[1rem] tracking-[0.07em] text-cyan uppercase">
                      No trackers attached
                    </p>
                    <p className="mt-1 text-[0.85rem] leading-relaxed text-dim">
                      No analytics scripts, no pixel beacons, no fake form
                      success. Just a message relay and a portfolio.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
