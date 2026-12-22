// All copy for the site. Facts and wording come from orhys.com (v1); kept short on purpose.

export const about = {
  name: "Orhys Brown",
  role: "Software Engineer, Frontend",
  place: "Brooklyn, NY",
  statement: "I’m a frontend engineer at Hemmings, where I own the design system and the checkout and listing flows.",
  body: "I came to software after more than a decade on the railroad. When I’m not shipping UI, I’m automating all aspects of my life or browsing classic cars I probably shouldn’t buy.",
};

export type Work = {
  name: string;
  line: string;
  status: string;
  url: string | null;
  image: string;
  imageAlt: string;
};

export const work: Work[] = [
  {
    name: "pathupdates.com",
    line: "Study guide for FRA engineer and conductor certification.",
    status: "Live",
    url: "https://pathupdates.com",
    image: "/projects/pathupdates.webp",
    imageAlt: "The pathupdates.com study guide dashboard",
  },
  {
    name: "YardMoves",
    line: "Drag-and-drop yard sheet that writes the crew’s switch list.",
    status: "Open source",
    url: "https://github.com/orhys/yardmoves-app",
    image: "/projects/yardmoves.webp",
    imageAlt: "The YardMoves yard sheet, with cars on each track and the switch list beside them",
  },
  {
    name: "Crowdbox",
    line: "A jukebox the whole room controls by voting.",
    status: "Open source",
    url: "https://github.com/orhys/crowdbox",
    image: "/projects/crowdbox.webp",
    imageAlt: "The Crowdbox room page, with the song playing now and the voted queue",
  },
  {
    name: "My Garage",
    line: "A home for your cars online.",
    status: "In progress",
    url: null,
    image: "/projects/my-garage.webp",
    imageAlt: "The My Garage app, showing a garage of BMW E30s",
  },
];

export const experience = [
  { year: "2022", title: "Software Engineer, Frontend", org: "Hemmings" },
  { year: "2011", title: "Designated Supervisor of Locomotive Engineers", org: "PATH" },
] as const;

export const stack = ["TypeScript", "React", "Next.js", "Vue", "Nuxt", "Tailwind", "Jest", "Cypress", "Design systems"];

export const contact = {
  email: "o@orhys.com",
  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/orhys" },
    { label: "GitHub", url: "https://github.com/orhys" },
  ],
  resume: { href: "/resume.pdf", download: "Orhys-Brown-Resume.pdf" },
};
