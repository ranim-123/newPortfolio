"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, Volume2, VolumeX, X } from "lucide-react";
import { GithubIcon } from "@/components/ui/GithubIcon";
import { useScrollState } from "@/hooks/useScroll";
import { useSoundContext } from "@/components/layout/SoundProvider";
import { sections } from "@/data/personal";
import { githubProfileUrl } from "@/data/social";

const SECTION_IDS = sections.map((section) => section.id);

export function Navbar() {
  const { activeSection, isScrolled } = useScrollState(SECTION_IDS);
  const { enabled, toggleSound } = useSoundContext();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (desktop.matches) setMenuOpen(false);
    };

    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  const soundLabel = enabled
    ? "Disable interface sound"
    : "Enable interface sound";

  return (
    <header
      className="nav-shell sticky top-0 z-50"
      data-scrolled={isScrolled ? "true" : "false"}
    >
      <div className="mx-auto flex h-[4.65rem] w-full max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link
          href="#home"
          className="group flex shrink-0 items-center gap-3"
          aria-label="Ranim developer realm — back to spawn point"
          data-sfx="click"
        >
          <span className="pixel-logo-mark" aria-hidden="true">
            R
          </span>
          <span className="leading-none">
            <span className="block font-display text-[0.62rem] tracking-tight text-ink transition-colors group-hover:text-cyan">
              RANIM
            </span>
            <span className="mt-2 hidden font-terminal text-[0.92rem] tracking-[0.18em] text-dim uppercase sm:block">
              Dev Realm
            </span>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-0.5 lg:flex"
          aria-label="Primary navigation"
        >
          {sections.map((section) => {
            const active = activeSection === section.id;
            return (
              <a
                key={section.id}
                href={section.href}
                className="nav-link"
                data-active={active ? "true" : "false"}
                aria-current={active ? "location" : undefined}
                data-sfx="click"
              >
                <span className="nav-link-index" aria-hidden="true">
                  {section.index}
                </span>
                {section.navLabel}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <span className="mr-1 hidden items-center gap-2 font-terminal text-[0.92rem] tracking-[0.1em] text-dim uppercase xl:flex">
            <span className="status-dot" aria-hidden="true" />
            online
          </span>

          <button
            type="button"
            className="pixel-icon-btn hidden sm:inline-flex"
            onClick={toggleSound}
            aria-pressed={enabled}
            aria-label={soundLabel}
            title={soundLabel}
            data-on={enabled ? "true" : "false"}
          >
            {enabled ? (
              <Volume2 size={17} aria-hidden="true" />
            ) : (
              <VolumeX size={17} aria-hidden="true" />
            )}
          </button>

          <a
            href={githubProfileUrl}
            className="pixel-icon-btn hidden sm:inline-flex"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ranim on GitHub (opens in a new tab)"
            title="GitHub profile"
            data-sfx="click"
          >
            <GithubIcon size={17} />
          </a>

          <button
            type="button"
            className="pixel-icon-btn lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            data-sfx={menuOpen ? "close" : "open"}
          >
            {menuOpen ? (
              <X size={18} aria-hidden="true" />
            ) : (
              <Menu size={18} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div id="mobile-navigation" className="mobile-nav-panel absolute inset-x-0 top-full lg:hidden">
          <nav
            className="mx-auto flex max-w-7xl flex-col px-4 py-4 sm:px-6"
            aria-label="Mobile navigation"
          >
            {sections.map((section) => {
              const active = activeSection === section.id;
              return (
                <a
                  key={section.id}
                  href={section.href}
                  className="flex items-center justify-between border-b border-line/70 py-3 font-terminal text-[1.18rem] tracking-[0.08em] text-muted uppercase transition-colors hover:text-cyan"
                  onClick={() => setMenuOpen(false)}
                  aria-current={active ? "location" : undefined}
                  data-active={active ? "true" : "false"}
                  data-sfx="click"
                >
                  <span className="flex items-center gap-3">
                    <span className="font-terminal text-[0.86rem] text-dim">
                      {section.index}
                    </span>
                    <span className={active ? "text-cyan" : undefined}>
                      {section.label}
                    </span>
                  </span>
                  <span className="font-terminal text-[1rem] text-cyan" aria-hidden="true">
                    &gt;
                  </span>
                </a>
              );
            })}

            <div className="mt-4 flex items-center justify-between gap-3">
              <button
                type="button"
                className="pixel-btn"
                data-size="sm"
                data-variant="ghost"
                onClick={toggleSound}
                aria-pressed={enabled}
              >
                {enabled ? (
                  <Volume2 size={14} aria-hidden="true" />
                ) : (
                  <VolumeX size={14} aria-hidden="true" />
                )}
                {enabled ? "Sound on" : "Sound off"}
              </button>

              <a
                href={githubProfileUrl}
                className="pixel-btn"
                data-size="sm"
                data-variant="ghost"
                target="_blank"
                rel="noopener noreferrer"
                data-sfx="click"
              >
                <GithubIcon size={14} />
                GitHub
              </a>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
