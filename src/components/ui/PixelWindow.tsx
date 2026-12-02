import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Tone = "violet" | "cyan" | "mint" | "gold" | "rose";

interface PixelWindowProps {
  title?: string;
  titleExtra?: ReactNode;
  tone?: Tone;
  className?: string;
  innerClassName?: string;
  bodyClassName?: string;
  panel?: "default" | "raised";
  /** Stretch the frame to the height of its grid/flex parent. Defaults to true. */
  fill?: boolean;
  children: ReactNode;
}

export function PixelWindow({
  title,
  titleExtra,
  tone = "violet",
  className,
  innerClassName,
  bodyClassName,
  panel = "default",
  fill = true,
  children,
}: PixelWindowProps) {
  return (
    <div className={cn("pixel-frame-wrap", fill && "h-full", className)}>
      <div className={cn("pixel-frame", fill && "h-full")} data-tone={tone}>
        <div
          className={cn(
            "pixel-frame-inner flex flex-col",
            fill && "h-full",
            innerClassName,
          )}
          data-panel={panel}
        >
          {title ? (
            <div className="pixel-window-bar">
              <span className="flex items-center gap-1" aria-hidden="true">
                <span className="pixel-window-dot" data-tone="rose" />
                <span className="pixel-window-dot" data-tone="gold" />
                <span className="pixel-window-dot" data-tone="mint" />
              </span>
              <span className="min-w-0 flex-1 truncate">{title}</span>
              {titleExtra ? (
                <span className="flex shrink-0 items-center gap-2 text-[0.78rem] text-dim">
                  {titleExtra}
                </span>
              ) : null}
            </div>
          ) : null}
          <div className={cn("min-h-0 flex-1", bodyClassName)}>{children}</div>
        </div>
      </div>
    </div>
  );
}
