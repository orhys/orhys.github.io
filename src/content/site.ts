// All copy for the site. Facts and wording come from orhys.com (v1); kept short on purpose.

export const about = {
  name: "Orhys Brown",
  greeting: "Hey, I’m Orhys.",
  role: "Software Engineer, Frontend",
  place: "Brooklyn, NY",
  // Reads straight on from the handwritten greeting: "Hey, I'm Orhys. Software Engineer. I bring designs to life in code ..."
  statement: "Software Engineer. I bring designs to life in code: design systems that keep a product consistent, and the checkout and listing flows where money changes hands.",
  body: "I came to code after eleven years on the railroad. Off the clock, I’m automating everything I can and browsing classic cars I probably shouldn’t buy.",
};

export const work = [
  { name: "pathupdates.com", line: "Study guide for FRA engineer and conductor certification.", status: "Live", url: "https://pathupdates.com" },
  { name: "YardMoves", line: "Drag-and-drop yard sheet that writes the crew’s switch list.", status: "Open source", url: "https://github.com/orhys/yardmoves-app" },
  { name: "Crowdbox", line: "A jukebox the whole room controls by voting.", status: "Open source", url: "https://github.com/orhys/crowdbox" },
  { name: "My Garage", line: "A home for your cars online.", status: "In progress", url: null },
] as const;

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
