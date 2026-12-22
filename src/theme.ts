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
    button: { textTransform: "none", fontWeight: 500, letterSpacing: 0 },
  },
});

export default theme;
