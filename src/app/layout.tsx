import type { Metadata, Viewport } from "next";
import { Caveat } from "next/font/google";
import "./globals.css";

// Handwritten display font, used only for the greeting.
const hand = Caveat({ variable: "--ff-hand", subsets: ["latin"], weight: "600" });

export const metadata: Metadata = {
  title: "Orhys Brown",
  description: "Orhys Brown, Software Engineer, Frontend, in Brooklyn. Design systems and checkout flows at Hemmings.",
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${hand.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
