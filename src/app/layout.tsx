import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://orhys.github.io"),
  title: "Orhys Brown",
  description: "Orhys Brown, Software Engineer in New York. I bring designs to life in code: design systems, and the checkout and listing flows where money changes hands.",
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="antialiased">
      <body>{children}</body>
    </html>
  );
}
