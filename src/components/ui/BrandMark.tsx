import { cn } from "@/lib/utils";

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={cn("pixel-svg block h-7 w-7", className)}
      aria-hidden="true"
      focusable="false"
    >
      <rect x="8" y="1" width="8" height="2" fill="#5EE7FF" />
      <rect x="5" y="3" width="14" height="3" fill="#5EE7FF" />
      <rect x="3" y="6" width="18" height="3" fill="#C4A7FF" />
      <rect x="1" y="9" width="22" height="4" fill="#8B5CF6" />
      <rect x="3" y="13" width="18" height="3" fill="#C4A7FF" />
      <rect x="6" y="16" width="12" height="3" fill="#5EE7FF" />
      <rect x="9" y="19" width="6" height="2" fill="#5EE7FF" />
      <rect x="5" y="5" width="3" height="2" fill="#F4F1FF" />
      <rect x="4" y="10" width="2" height="2" fill="#F4F1FF" opacity="0.8" />
      <rect x="15" y="9" width="4" height="2" fill="#FF8AD8" opacity="0.75" />
    </svg>
  );
}
