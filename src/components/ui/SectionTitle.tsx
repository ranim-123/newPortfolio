import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionTitleProps {
  id?: string;
  index: string;
  eyebrow: string;
  title: ReactNode;
  description: string;
  className?: string;
}

export function SectionTitle({
  id,
  index,
  eyebrow,
  title,
  description,
  className,
}: SectionTitleProps) {
  return (
    <header className={cn("relative", className)}>
      <div className="mb-5 flex items-center gap-3">
        <span className="flex items-center gap-2 font-terminal text-[1.05rem] tracking-[0.16em] text-cyan uppercase">
          <span className="inline-block h-1.5 w-1.5 bg-cyan" aria-hidden="true" />
          {eyebrow}
        </span>
        <span className="hidden h-px flex-1 bg-line sm:block" aria-hidden="true" />
        <span className="font-terminal text-[0.95rem] tracking-[0.14em] text-dim">
          SECTION {index}
        </span>
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(16rem,0.9fr)] lg:items-end lg:gap-12">
        <h2 id={id} className="section-title heading-shadow text-ink">
          {title}
        </h2>
        <p className="max-w-xl text-[0.98rem] leading-relaxed text-muted sm:text-base">
          {description}
        </p>
      </div>
    </header>
  );
}
