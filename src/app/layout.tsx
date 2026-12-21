import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans } from "next/font/google";
import { InlineScript } from "@/components/InlineScript";
import "./globals.css";

const plex = IBM_Plex_Sans({
  variable: "--font-plex",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Orhys Brown | Software Engineer, Frontend",
    template: "%s · Orhys Brown",
  },
  description:
    "Eleven years operating trains. Now I build the tracks your users ride. Software Engineer in Brooklyn: design systems and the flows where money changes hands.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f1ede3" },
    { media: "(prefers-color-scheme: dark)", color: "#16150f" },
  ],
};

// Before first paint: skip the intro for return visits in this tab, deep links
// and reduced motion. The Intro component sets "play" itself once it starts.
const introScript = `try{var d=document.documentElement;if(sessionStorage.getItem("intro-seen")||location.hash||matchMedia("(prefers-reduced-motion: reduce)").matches)d.dataset.intro="skip"}catch(e){document.documentElement.dataset.intro="skip"}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${plex.variable} antialiased`} suppressHydrationWarning>
      <body className="min-h-svh font-sans">
        <InlineScript html={introScript} />
        {children}
      </body>
    </html>
  );
}
