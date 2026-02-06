import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "OrcAgent — Multi-Instance Claude Code Orchestration",
  description:
    "Run multiple Claude Code agents in parallel across iTerm2 windows. Coordinate via Redis, assign specialized roles, and ship faster.",
  openGraph: {
    title: "OrcAgent — Multi-Instance Claude Code Orchestration",
    description:
      "Run multiple Claude Code agents in parallel across iTerm2 windows. Coordinate via Redis, assign specialized roles, and ship faster.",
    type: "website",
    url: "https://orcagent.dev",
  },
  twitter: {
    card: "summary_large_image",
    title: "OrcAgent — Multi-Instance Claude Code Orchestration",
    description:
      "Run multiple Claude Code agents in parallel across iTerm2 windows. Coordinate via Redis, assign specialized roles, and ship faster.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
