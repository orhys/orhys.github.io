import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono } from "next/font/google";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { ThemeProvider } from "@mui/material/styles";
import { Navbar } from "@/components/Navbar";
import theme from "@/theme";
import "./globals.css";

// IBM Plex Mono, self-hosted by next/font at build time (no requests to
// Google). Exposed as --font-plex-mono (Tailwind already defines --font-mono).
const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["300", "500"], // Light for text, Medium for the name
  display: "swap",
  variable: "--font-plex-mono",
});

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
    <html lang="en" className={`antialiased ${plexMono.variable}`}>
      <body>
        {/* Material UI: styles go in @layer mui (see globals.css), so Tailwind
            utilities still win; the cache provider writes them into the
            prerendered HTML. */}
        <AppRouterCacheProvider options={{ enableCssLayer: true }}>
          <ThemeProvider theme={theme}>
            <Navbar />
            {children}
          </ThemeProvider>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
