import type { Metadata, Viewport } from "next";
import { Covered_By_Your_Grace } from "next/font/google";
import "./globals.css";

// Handwritten capitals for the greeting. A stand-in until it can be traced from Orhys's own handwriting.
const hand = Covered_By_Your_Grace({ variable: "--ff-hand", subsets: ["latin"], weight: "400" });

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
