"use client";

import { useState, type ReactNode } from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import CloseIcon from "@mui/icons-material/Close";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import MailOutlinedIcon from "@mui/icons-material/MailOutlined";
import MenuIcon from "@mui/icons-material/Menu";
import { about, contact } from "@/content/site";

type NavLink = { label: string; href: string; icon: ReactNode; download?: string; external?: boolean };

// The site's real destinations (src/content/site.ts); it has a single page,
// so there are no section links.
const links: NavLink[] = [
  { label: "Résumé", href: contact.resume.href, download: contact.resume.download, icon: <DescriptionOutlinedIcon /> },
  ...contact.links.map((l) => ({
    label: l.label,
    href: l.url,
    external: true,
    icon: l.label === "GitHub" ? <GitHubIcon /> : <LinkedInIcon />,
  })),
  { label: "Email", href: `mailto:${contact.email}`, icon: <MailOutlinedIcon /> },
];

// Attributes for each link's <a>: download for the résumé, new tab for
// GitHub / LinkedIn.
const anchorProps = (l: NavLink) => ({
  href: l.href,
  ...(l.download ? { download: l.download } : {}),
  ...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {}),
});

// Mobile first: on phones the bar shows the name and a menu button that opens a
// drawer from the right with the links; from the sm breakpoint (600px) the
// links sit in the bar and the menu button is hidden.
export function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <>
      <AppBar
        position="fixed"
        color="transparent"
        elevation={0}
        sx={{ backgroundImage: "none", bgcolor: "rgba(0, 0, 0, 0.6)", backdropFilter: "blur(12px)" }}
      >
        <Toolbar sx={{ px: { xs: 2, sm: 3, md: 4 } }}>
          <Typography
            component="a"
            href="/"
            sx={{ flexGrow: 1, fontWeight: 700, fontSize: "1.05rem", color: "inherit", textDecoration: "none" }}
          >
            {about.name}
          </Typography>

          <Box component="nav" aria-label="Main" sx={{ display: { xs: "none", sm: "block" } }}>
            <Box component="ul" sx={{ display: "flex", gap: 0.5, m: 0, p: 0, listStyle: "none" }}>
              {links.map((l) => (
                <li key={l.label}>
                  <Button component="a" color="inherit" {...anchorProps(l)}>
                    {l.label}
                  </Button>
                </li>
              ))}
            </Box>
          </Box>

          <IconButton
            color="inherit"
            edge="end"
            aria-label="Open menu"
            aria-controls="nav-drawer"
            aria-expanded={open}
            onClick={() => setOpen(true)}
            sx={{ display: { sm: "none" } }}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      <Drawer
        id="nav-drawer"
        anchor="right"
        open={open}
        onClose={close}
        sx={{
          display: { sm: "none" },
          // Solid black: MUI's dark mode would tint the raised panel grey.
          "& .MuiDrawer-paper": {
            width: "min(80vw, 300px)",
            bgcolor: "#000",
            backgroundImage: "none",
            borderLeft: 1,
            borderColor: "divider",
          },
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", px: 2, minHeight: 56 }}>
          <Typography sx={{ fontWeight: 700 }}>{about.name}</Typography>
          <IconButton color="inherit" edge="end" aria-label="Close menu" onClick={close}>
            <CloseIcon />
          </IconButton>
        </Box>
        <Divider />
        <List component="nav" aria-label="Main">
          {links.map((l) => (
            <ListItem key={l.label} disablePadding>
              <ListItemButton component="a" onClick={close} {...anchorProps(l)}>
                <ListItemIcon sx={{ minWidth: 40, color: "inherit" }}>{l.icon}</ListItemIcon>
                <ListItemText primary={l.label} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>
    </>
  );
}
