// All copy for the site lives here. Wording is carried over from orhys.com (v1).

export type Link = { label: string; url: string };

export type Project = {
  slug: string;
  label: string;
  title: string;
  summary: string;
  tags: string[];
  links: Link[];
  image: string;
  imageAlt: string;
};

export type Stop = { year: string; role: string; where: string; status: "boarding" | "arrived" | "departed" };

export const hero = {
  kicker: "Next stop: Brooklyn",
  title: "Eleven years operating trains. Now I build the tracks your users ride.",
  body:
    "I’m a Frontend Engineer at Hemmings, where I own the design system and the checkout and listing flows. I came to software after more than a decade on the railroad. When I’m not shipping UI, I’m automating all aspects of my life or browsing classic cars I probably shouldn’t buy.",
};

export const stack = ["TypeScript", "Vue", "Nuxt", "React", "Next.js", "Tailwind", "Jest · Cypress", "Design systems"];

export const projects: Project[] = [
  {
    slug: "pathupdates",
    label: "Live · Real users",
    title: "pathupdates.com",
    summary:
      "A study guide for FRA engineer and conductor certification, written by someone who actually took the test. Practice quizzes, daily runs and full mock exams. Where my two careers meet.",
    tags: ["Vue", "Content design", "Analytics", "Rail"],
    links: [{ label: "Visit the site", url: "https://pathupdates.com" }],
    image: "/projects/pathupdates.png",
    imageAlt: "The pathupdates.com study guide homepage",
  },
  {
    slug: "yardmoves",
    label: "Open source",
    title: "YardMoves",
    summary:
      "A digital yard sheet for a rail yard. Drag a car to another track and it writes the switch list the crew works from. It refuses any move that breaks the real rules: no cab, no move.",
    tags: ["React", "TypeScript", "Laravel", "Drag and drop"],
    links: [{ label: "Code on GitHub", url: "https://github.com/orhys/yardmoves-app" }],
    image: "/projects/yardmoves.png",
    imageAlt: "The YardMoves yard sheet, with cars on each track and the switch list beside them",
  },
  {
    slug: "crowdbox",
    label: "Open source · Prototype",
    title: "Crowdbox",
    summary:
      "A jukebox the whole room controls. Guests scan a QR code, request songs and vote on what plays next. When the queue runs dry, it plays to the blended taste of whoever is in the room.",
    tags: ["React", "Real time", "Laravel", "Spotify API"],
    links: [{ label: "Code on GitHub", url: "https://github.com/orhys/crowdbox" }],
    image: "/projects/crowdbox.png",
    imageAlt: "The Crowdbox room page, with the song playing now and the voted queue",
  },
  {
    slug: "my-garage",
    label: "In the yard · In progress",
    title: "My Garage",
    summary:
      "A home for your cars online. Add one by year, make, model and trim from a live vehicle database, keep notes and photo galleries, and share the whole garage at your own link. Currently being rebuilt in Vue.",
    tags: ["Vue", "Inertia", "Laravel", "CarAPI"],
    links: [],
    image: "/projects/my-garage.png",
    imageAlt: "The My Garage app, showing a garage of four BMW E30s with their status: owned, looking to buy or sold",
  },
];

// Newest first, as on the v1 departure board.
export const career: Stop[] = [
  { year: "Now", role: "Senior Software Engineer, Frontend", where: "Your team?", status: "boarding" },
  { year: "2022", role: "Software Engineer, Frontend", where: "Hemmings", status: "arrived" },
  { year: "2011", role: "Designated Supervisor of Locomotive Engineers", where: "PATH", status: "departed" },
];

export const contact = {
  email: "o@orhys.com",
  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/orhys" },
    { label: "GitHub", url: "https://github.com/orhys" },
  ],
  resume: { href: "/resume.pdf", download: "Orhys-Brown-Resume.pdf" },
};
