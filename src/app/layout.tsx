import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Press_Start_2P, Space_Grotesk, VT323 } from "next/font/google";
import { SoundProvider } from "@/components/layout/SoundProvider";
import { personal } from "@/data/personal";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const pressStart = Press_Start_2P({
  variable: "--font-press-start",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const vt323 = VT323({
  variable: "--font-vt323",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

function siteUrl(): URL {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    try {
      return new URL(configured);
    } catch {
      // Fall through to the local default when the env value is malformed.
    }
  }
  return new URL("http://localhost:3000");
}

const description =
  "Ranim is a Computer Science student and full-stack developer building web and mobile experiences. Explore a pixel-art developer realm with real projects, skills, GitHub signals, and a working contact relay.";

export const metadata: Metadata = {
  metadataBase: siteUrl(),
  title: {
    default: "Ranim — Full-Stack Developer & CS Student",
    template: "%s — Ranim",
  },
  description,
  applicationName: "Ranim's Developer Realm",
  authors: [{ name: personal.name }],
  creator: personal.name,
  category: "technology",
  keywords: [
    "Ranim",
    "full-stack developer",
    "computer science student",
    "web developer",
    "mobile developer",
    "pixel art portfolio",
    "projects",
    "GitHub",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Ranim's Developer Realm",
    title: "Ranim — Full-Stack Developer & CS Student",
    description,
  },
  twitter: {
    card: "summary",
    title: "Ranim — Full-Stack Developer & CS Student",
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "dark",
  themeColor: "#05050f",
};

const bootScript = `try{var s=window.sessionStorage.getItem("ranim:booted");if(s||window.matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.dataset.boot="skip"}}catch(e){document.documentElement.dataset.boot="skip"}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${pressStart.variable} ${vt323.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <div className="global-backdrop" aria-hidden="true" />
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <SoundProvider>{children}</SoundProvider>
      </body>
    </html>
  );
}
