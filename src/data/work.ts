export type Link = { title: string; url: string };

export type WorkEntry = {
  outcome: string;
  name: string;
  role: string;
  years: string;
  detail?: string;
  stack?: string[];
  links?: Link[];
};

export const ROLES: WorkEntry[] = [
  {
    outcome:
      "Took greenfield products from zero to MVP, including banking and financial projection platforms on one codebase for Android, iOS and web.",
    name: "UpTech Works",
    role: "Senior Software Developer",
    years: "2021 to 2024",
    detail:
      "KYC and ID verification, reconciliation jobs that sync several APIs, admin interfaces, CI/CD for mobile and web.",
    stack: ["Next.js", "Nest.js", "Flutter", "TypeScript", "React", "Prisma"],
    links: [{ title: "Uptech Studio", url: "https://upte.ch/" }],
  },
  {
    outcome:
      "Automated advertising and analytics work that had taken hundreds of hours a month of manual entry.",
    name: "G5",
    role: "Software Engineer",
    years: "2019 to 2020",
    detail:
      "Custom dashboards and reporting, SQL, DAGs and ETL for the data warehouse, analytics tracking.",
    stack: ["Ruby on Rails", "Python", "TypeScript", "Node"],
  },
  {
    outcome:
      "Made hundreds of sites faster by cutting JavaScript bloat, and piloted the architecture of a new analytics tracking product.",
    name: "G5",
    role: "Associate Software Engineer",
    years: "2018 to 2019",
    detail: "An in-house replacement for Google Tag Manager.",
    links: [
      { title: "gtm-to-git", url: "https://github.com/ctsstc/gtm-to-git" },
    ],
  },
  {
    outcome:
      "Rebuilt the product from scratch on a normalized database while every QR code already in print kept working.",
    name: "cQpon (CuriousQ)",
    role: "Lead Web Engineer",
    years: "2013 to 2017",
    detail:
      "Joined as an intern and led web development eight weeks later. Front end, back end and a team of interns.",
    stack: ["PHP", "Slim", "Twig", "MySQL", "Backbone"],
  },
];

export const PROJECTS: WorkEntry[] = [
  {
    outcome:
      "Live: type any food and get a ruling on its Cube Rule shape, with daily spending caps that fail closed.",
    name: "Cube Rule Oracle",
    role: "Personal project",
    years: "2026",
    stack: ["React", "Cloudflare Pages Functions", "D1", "KV", "Turnstile"],
    links: [
      { title: "Play", url: "https://cube-rule-oracle.pages.dev" },
      {
        title: "Source",
        url: "https://github.com/ctsstc/typesafe-ai-cube-rule",
      },
    ],
  },
  {
    outcome:
      "Live: rock paper scissors for 2 to 8 people who are never online at the same time, with a CLI that runs through npx.",
    name: "Async Rock Paper Scissors",
    role: "Personal project",
    years: "2026",
    stack: ["Hono", "Cloudflare Workers", "Turso"],
    links: [
      { title: "Play", url: "https://async-rps.codermeister.workers.dev" },
      {
        title: "Source",
        url: "https://github.com/ctsstc/multi-player-rock-paper-scissors",
      },
    ],
  },
  {
    outcome:
      "An AeroPress timer watchapp for Pebble Time 2, written in TypeScript on the new Alloy runtime.",
    name: "Pebble AeroPress Timer",
    role: "Personal project",
    years: "2026",
    stack: ["TypeScript", "Pebble Alloy"],
    links: [
      {
        title: "Site",
        url: "https://ctsstc.github.io/pebble-aeropress-timer/",
      },
      {
        title: "Source",
        url: "https://github.com/ctsstc/pebble-aeropress-timer",
      },
    ],
  },
  {
    outcome:
      "Redesigned an image to ICO converter around a live conversion feed. It has converted 56 million icons.",
    name: "ConvertICO",
    role: "Client project",
    years: "2012",
    stack: ["PHP", "MySQL", "jQuery"],
  },
  {
    outcome:
      "Revived an abandoned job search engine for Mexico with a scraper that gathered up to 80,000 listings.",
    name: "Haytrabajo.mx",
    role: "Web project",
    years: "2011",
    stack: ["PHP", "MySQL", "jQuery"],
  },
];
