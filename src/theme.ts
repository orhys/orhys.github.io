"use client";

import { createTheme } from "@mui/material/styles";

// Material UI theme: dark, black and white to match the page, and the same
// font as the body: IBM Plex Mono (loaded in layout.tsx).
const theme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#ffffff" },
    background: { default: "#000000", paper: "#000000" },
    text: { primary: "#ffffff", secondary: "rgba(255, 255, 255, 0.6)" },
    divider: "rgba(255, 255, 255, 0.12)",
  },
  typography: {
    fontFamily: 'var(--font-plex-mono), ui-monospace, "SF Mono", Menlo, Consolas, monospace',
    // Thin: Light (300) for text and links, Medium (500) for the name.
    fontWeightLight: 300,
    fontWeightRegular: 300,
    fontWeightMedium: 500,
    fontWeightBold: 500,
    button: { textTransform: "none", fontWeight: 300, letterSpacing: 0 },
  },
});

export default theme;
