import type { Metadata } from "next";
import { Big_Shoulders_Display, Archivo } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { site } from "@/lib/site";
import "./globals.css";

// Stadium-scoreboard display face for headlines; a sturdy grotesk for reading.
const display = Big_Shoulders_Display({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-display",
});

const sans = Archivo({
  subsets: ["latin"],
  variable: "--font-sans",
});

const title = `${site.name} — Find the match a banned cheater cost you`;
const description =
  "When FACEIT bans a player you reported, CheckMate instantly finds the exact match you shared with them — one click, straight to the room. Free, no account, reads only your own data.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "faceit",
    "cs2",
    "cheater checker",
    "banned player",
    "reclaim elo",
    "faceit extension",
  ],
  metadataBase: new URL(`https://${site.domain}`),
  openGraph: {
    title,
    description,
    url: `https://${site.domain}`,
    siteName: site.name,
    type: "website",
    images: [{ url: "/logo.png", width: 1024, height: 1024, alt: site.name }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/logo.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable}`}
    >
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
