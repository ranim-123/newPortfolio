import type { Metadata } from "next";
import { ArrowLeft, Ghost } from "lucide-react";
import { PixelButton } from "@/components/ui/PixelButton";
import { PixelWindow } from "@/components/ui/PixelWindow";

export const metadata: Metadata = {
  title: "Save file not found",
  description: "This route is not part of Ranim's developer realm.",
};

export default function NotFound() {
  return (
    <main
      id="main"
      className="relative flex min-h-[80svh] flex-1 items-center justify-center px-4 py-20"
    >
      <div className="w-full max-w-xl">
        <PixelWindow
          title="save_file_not_found.err"
          titleExtra="ERROR 404"
          tone="rose"
          panel="raised"
          bodyClassName="p-6 text-center sm:p-9"
        >
          <span className="mx-auto grid h-16 w-16 place-items-center border-2 border-rose/50 bg-rose/5 text-rose shadow-[4px_4px_0_#02020a]">
            <Ghost size={28} aria-hidden="true" />
          </span>
          <p className="mt-5 font-display text-[0.8rem] leading-relaxed text-ink">
            SAVE FILE NOT FOUND
          </p>
          <p className="mx-auto mt-3 max-w-sm text-[0.96rem] leading-relaxed text-muted">
            This route is outside the mapped realm. The pixels are fine — the
            coordinates are not.
          </p>
          <div className="mx-auto mt-5 max-w-sm border border-line bg-abyss/70 p-3 text-left font-terminal text-[0.94rem] leading-relaxed text-dim">
            <p>&gt; load /unknown-route</p>
            <p className="text-rose">&gt; no save file at this coordinate</p>
            <p className="text-mint">&gt; return to spawn point</p>
          </div>
          <div className="mt-6 flex justify-center">
            <PixelButton
              href="/"
              external={false}
              variant="primary"
              size="md"
              icon={<ArrowLeft size={14} aria-hidden="true" />}
            >
              Return to spawn
            </PixelButton>
          </div>
        </PixelWindow>
      </div>
    </main>
  );
}
