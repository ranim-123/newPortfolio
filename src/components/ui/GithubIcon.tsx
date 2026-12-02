import type { SVGProps } from "react";
import { siGithub } from "simple-icons";

interface GithubIconProps extends Omit<SVGProps<SVGSVGElement>, "width" | "height"> {
  size?: number;
}

/**
 * GitHub mark from Simple Icons.
 *
 * lucide-react 1.x no longer ships brand icons, so the GitHub glyph lives
 * here as a small, currentColor-driven replacement.
 */
export function GithubIcon({ size = 16, className, ...props }: GithubIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      className={className}
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d={siGithub.path} />
    </svg>
  );
}
