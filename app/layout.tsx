import type { Metadata, Viewport } from "next";
import { Inter_Tight, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import Nav from "@/components/Nav";
import "./globals.css";

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  weight: ["400", "500", "600", "700"],
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  weight: "400",
  style: ["italic", "normal"],
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["400", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ryanmwakio.vercel.app"),
  title: "Ryan Mwakio — Software Developer",
  description:
    "Ryan Mwakio is a full-stack software developer building web, mobile and API systems end to end with TypeScript, Next.js, Vue, Laravel, NestJS and the cloud.",
  keywords: [
    "Ryan Mwakio",
    "software developer",
    "full-stack engineer",
    "Next.js",
    "Laravel",
    "NestJS",
  ],
  openGraph: {
    title: "Ryan Mwakio — Software Developer",
    description: "Software, engineered: web, mobile & APIs, end to end.",
    type: "website",
    url: "https://ryanmwakio.vercel.app",
  },
};

export const viewport: Viewport = {
  themeColor: "#0c0c0c",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${interTight.variable} ${instrumentSerif.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-screen">
        <Nav />
        {children}
      </body>
    </html>
  );
}
