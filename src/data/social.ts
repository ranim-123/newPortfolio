export interface SocialChannel {
  id: "github" | "email" | "linkedin";
  label: string;
  handle: string;
  href: string;
  description: string;
  placeholder: string;
}

/**
 * Social channels
 * ---------------------------------------------------------------------------
 * GitHub is live. Email and LinkedIn are clearly marked placeholders until
 * you fill in your own values below. Empty hrefs are rendered as locked slots,
 * never as buttons with fake destinations.
 * ---------------------------------------------------------------------------
 */
export const socialChannels: SocialChannel[] = [
  {
    id: "github",
    label: "GitHub",
    handle: "@ranim-123",
    href: "https://github.com/ranim-123",
    description: "Source code, experiments, and quest history.",
    placeholder: "",
  },
  {
    id: "email",
    label: "Email",
    handle: "Add your address",
    href: "",
    description: "Direct mail channel for thoughtful messages.",
    placeholder: "your.email@example.com",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "Add your profile",
    href: "",
    description: "Professional network and experience capsule.",
    placeholder: "https://linkedin.com/in/your-handle",
  },
];

export const githubProfileUrl = "https://github.com/ranim-123";
export const githubUsername = "ranim-123";
