export interface WorkItem {
  name: string;
  kind: string;
  when: string;
  line: string;
  link?: { url: string; label: string };
}

const GITHUB = "https://github.com/ctsstc";

export const WORK: WorkItem[] = [
  {
    name: "Uptech Studio",
    kind: "Senior Software Developer",
    when: "2021",
    line: "Banking platforms, financial projections and admin tools, with one codebase for Android, iOS and web.",
    link: { url: "https://upte.ch/", label: "upte.ch" },
  },
  {
    name: "G5",
    kind: "Web content to software engineer",
    when: "2015 to 2020",
    line: "Advertising and analytics platforms, including an in-house replacement for Google Tag Manager.",
  },
  {
    name: "cQpon",
    kind: "Intern to lead web engineer",
    when: "2013 to 2017",
    line: "Rebuilt the site from scratch and moved the product to mobile coupons and punch cards.",
  },
  {
    name: "Cube Rule Oracle",
    kind: "Side project",
    when: "2026",
    line: "Type any food and get a ruling on which of the nine Cube Rule shapes it is.",
    link: { url: `${GITHUB}/typesafe-ai-cube-rule`, label: "GitHub" },
  },
  {
    name: "Async Rock Paper Scissors",
    kind: "Side project",
    when: "2026",
    line: "Rock paper scissors for 2 to 8 players who are never online at the same time.",
    link: {
      url: `${GITHUB}/multi-player-rock-paper-scissors`,
      label: "GitHub",
    },
  },
  {
    name: "Bagel Review Board",
    kind: "Side project",
    when: "2026",
    line: "Describe a bagel order and get a ruling under the Uptech Studio bagel policy.",
    link: { url: `${GITHUB}/typesafe-ai-uptech-bagel-policy`, label: "GitHub" },
  },
  {
    name: "Pebble AeroPress Timer",
    kind: "Watchapp",
    when: "2026",
    line: "A step by step AeroPress timer for the Pebble Time 2, written in TypeScript.",
    link: { url: `${GITHUB}/pebble-aeropress-timer`, label: "GitHub" },
  },
  {
    name: "ConvertICO",
    kind: "Client work",
    when: "2012",
    line: "Redesign of a popular image to ICO converter, with a live feed of conversions.",
    link: { url: "/wp/portfolio/convertico-com", label: "Old portfolio" },
  },
  {
    name: "CorkyApp",
    kind: "College final project",
    when: "2013",
    line: "A virtual cork board with boards, notes and a rich text editor.",
    link: { url: "/wp/portfolio/corkyapp-com", label: "Old portfolio" },
  },
];
