"use client";

import { createTheme } from "@mui/material/styles";

// Material UI theme: dark, black and white to match the page, and the same
// system font as the body (the site loads no web fonts).
const theme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#ffffff" },
    background: { default: "#000000", paper: "#000000" },
    text: { primary: "#ffffff", secondary: "rgba(255, 255, 255, 0.6)" },
    divider: "rgba(255, 255, 255, 0.12)",
  },
  typography: {
    fontFamily: 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif',
    button: { textTransform: "none", fontWeight: 500, letterSpacing: 0 },
  },
});

export default theme;
