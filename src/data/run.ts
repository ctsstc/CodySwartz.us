export type Link = { title: string; url: string };

export type TrailKind = "web" | "wrist" | "tool";

export const TRAIL_KEY: Record<TrailKind, string> = {
  web: "Live on the web",
  wrist: "On your wrist",
  tool: "Tools and bots",
};

export type Project = {
  name: string;
  kind: TrailKind;
  year: string;
  outcome: string;
  stack: string[];
  links: Link[];
};

export const PROJECTS: Project[] = [
  {
    name: "The YardStand",
    kind: "web",
    year: "2026",
    outcome:
      "A neighborhood marketplace for homemade goods. Find bread, backyard eggs, honey and produce at the stands near you, and check in so others know what is out. An early version is live.",
    stack: ["SvelteKit", "Supabase", "Tailwind", "Cloudflare Pages"],
    links: [{ title: "Live site", url: "https://theyardstand.com" }],
  },
  {
    name: "Cube Rule Oracle",
    kind: "web",
    year: "2026",
    outcome:
      "Type any food and get a stamped ruling on which Cube Rule shape it is: toast, sandwich, taco, sushi and more.",
    stack: ["React", "Cloudflare Pages Functions", "D1", "KV", "Turnstile"],
    links: [
      { title: "Live site", url: "https://cube-rule-oracle.pages.dev" },
      { title: "Source", url: "https://github.com/ctsstc/typesafe-ai-cube-rule" },
    ],
  },
  {
    name: "Async Rock Paper Scissors",
    kind: "web",
    year: "2026",
    outcome:
      "Rock paper scissors for 2 to 8 people who are never online at the same time, with a CLI you can run with npx.",
    stack: ["Hono", "Cloudflare Workers", "Turso", "Web Audio"],
    links: [
      { title: "Live site", url: "https://async-rps.codermeister.workers.dev" },
      {
        title: "Source",
        url: "https://github.com/ctsstc/multi-player-rock-paper-scissors",
      },
    ],
  },
  {
    name: "Bagel Review Board",
    kind: "web",
    year: "2026",
    outcome:
      "Describe a bagel order and get a verdict under Uptech Studio's tongue in cheek bagel policy.",
    stack: ["React", "Cloudflare Pages Functions", "KV"],
    links: [
      { title: "Live site", url: "https://bagel-review-board.pages.dev" },
      {
        title: "Source",
        url: "https://github.com/ctsstc/typesafe-ai-uptech-bagel-policy",
      },
    ],
  },
  {
    name: "Pebble AeroPress Timer",
    kind: "wrist",
    year: "2026",
    outcome:
      "An inverted method AeroPress timer for the Pebble Time 2, with tap zones, chimes and a simplified steps mode.",
    stack: ["TypeScript", "Pebble Alloy"],
    links: [
      {
        title: "Pebble Appstore",
        url: "https://apps.repebble.com/aeropress-timer_cc90e8a3e8324eb1a31a90cd",
      },
      {
        title: "Project page",
        url: "https://ctsstc.github.io/pebble-aeropress-timer/",
      },
      { title: "Source", url: "https://github.com/ctsstc/pebble-aeropress-timer" },
    ],
  },
  {
    name: "hackbot",
    kind: "tool",
    year: "2017 to 2020",
    outcome:
      "The OSU Cascades Tech Club's Discord bot. Moved it to TypeScript, added test coverage and shipped releases 2.0 to 2.4.",
    stack: ["TypeScript", "Discord.js", "Jest"],
    links: [{ title: "Source", url: "https://github.com/osu-cascades/hackbot" }],
  },
  {
    name: "Discord Key Binding Suppression",
    kind: "tool",
    year: "2018",
    outcome:
      "A Windows utility that swallows a game key and remaps it, so one key can double as push to talk.",
    stack: ["C#", "Windows"],
    links: [
      {
        title: "Source",
        url: "https://github.com/ctsstc/Discord-Key-Binding-Supression",
      },
    ],
  },
];

export type Role = {
  title: string;
  years: string;
  detail: string;
};

export type Stop = {
  year: string;
  title: string;
  org: string;
  years: string;
  detail: string;
  roles?: Role[];
  turningPoint?: string;
  link?: Link;
};

export const JOURNEY: Stop[] = [
  {
    year: "2005",
    title: "Rental Attendant, then Rental Night Manager",
    org: "Hoodoo Ski and Recreation",
    years: "2005 to 2020",
    detail: "Ski and snowboard setup and repair at the local hill.",
  },
  {
    year: "2008",
    title: "Programmer and Moderator",
    org: "Awesom-O Diablo II Bot",
    years: "2008 to 2020",
    detail: "A first team software project: C#, SVN and a lot of community support.",
  },
  {
    year: "2010",
    title: "AAOT, Computer Science",
    org: "Central Oregon Community College",
    years: "2010 to 2013",
    detail: "Started on networking and switched to computer science in year two.",
    turningPoint: "Dropped in on computer science",
  },
  {
    year: "2012",
    title: "First web projects",
    org: "ConvertICO, CorkyApp and a PHP ORM",
    years: "2012 to 2013",
    detail:
      "Redesigned an image to icon converter and built a virtual cork board as a college final project.",
    link: { title: "Last decade's site", url: "/wp" },
  },
  {
    year: "2013",
    title: "Web Developer Intern, then Lead Web Engineer",
    org: "CuriousQ (cQpon)",
    years: "2013 to 2017",
    detail:
      "Rebuilt the product from scratch, managed interns and shipped digital coupons and punch cards.",
    turningPoint: "Intern to lead in eight weeks",
  },
  {
    year: "2015",
    title: "Web Content Specialist to Software Engineer",
    org: "G5",
    years: "2015 to 2020",
    detail: "Four roles in five years, each one closer to the code.",
    roles: [
      {
        title: "Web Content Specialist",
        years: "2015 to 2016",
        detail:
          "Delivered hundreds of client sites, and built bookmarklets and a Chrome extension that sped up the team.",
      },
      {
        title: "Software Test Engineer",
        years: "2016 to 2018",
        detail:
          "Helped build a regression testing platform with visual regression, and mentored testers into writing automation.",
      },
      {
        title: "Associate Software Engineer",
        years: "2018 to 2019",
        detail:
          "Piloted a new analytics tracking product and an in-house replacement for Google Tag Manager.",
      },
      {
        title: "Software Engineer",
        years: "2019 to 2020",
        detail:
          "Automated advertising and analytics platforms, with dashboards and data warehouse pipelines.",
      },
    ],
    turningPoint: "From content to code",
  },
  {
    year: "2017",
    title: "Bachelor's degree, Computer Science",
    org: "Oregon State University Cascades",
    years: "2017 to 2020",
    detail: "Maintained hackbot for the Tech Club along the way.",
  },
  {
    year: "2021",
    title: "Senior Software Developer",
    org: "Uptech Studio",
    years: "2021",
    detail:
      "Banking platforms, admin tools and greenfield apps from zero to MVP with Next.js, Nest.js, Flutter and TypeScript.",
  },
];

export type Group = {
  name: string;
  role: string;
  years?: string;
  detail: string;
  links: Link[];
};

export const COMMUNITY: Group[] = [
  {
    name: "Deschutes Tech Guild",
    role: "Organizer",
    years: "2025 onward",
    detail:
      "Monthly meetups, speakers, streams and hack nights for Central Oregon. Gave a 2025 talk on automating grocery coupons.",
    links: [
      { title: "Website", url: "https://www.deschutestechguild.com/" },
      {
        title: "Talk repo",
        url: "https://github.com/ctsstc/2025-dtg-safeway-clicker-presentation",
      },
    ],
  },
  {
    name: "BendJS",
    role: "Organizer",
    years: "2017 to 2025",
    detail:
      "Ran the monthly Bend JavaScript meetup until it merged into the Deschutes Tech Guild.",
    links: [{ title: "GitHub", url: "https://github.com/BendJS" }],
  },
  {
    name: "Kumoricon",
    role: "Website and IT crew",
    detail: "Website and IT work for the anime convention.",
    links: [
      { title: "Website", url: "https://www.kumoricon.org/" },
      { title: "GitHub", url: "https://github.com/kumoricon" },
    ],
  },
  {
    name: "OSU Cascades Tech Club",
    role: "hackbot maintainer",
    years: "2017 to 2020",
    detail: "221 commits and 30 merged pull requests on the club's Discord bot.",
    links: [{ title: "hackbot", url: "https://github.com/osu-cascades/hackbot" }],
  },
];

export type Upstream = { project: string; what: string; year: string; url: string };

export const UPSTREAM: Upstream[] = [
  {
    project: "RustDesk",
    what: "Address book toolbar button that opens the web console",
    year: "2026",
    url: "https://github.com/rustdesk/rustdesk/pull/16680",
  },
  {
    project: "Payload CMS",
    what: "MCP plugin fix for TypeScript 6",
    year: "2026",
    url: "https://github.com/payloadcms/payload/pull/17109",
  },
  {
    project: "The Marvellous Suspender",
    what: "Tab previews without reloading the tab, starting from my own bug report",
    year: "2026",
    url: "https://github.com/gioxx/MarvellousSuspender/pull/516",
  },
  {
    project: "Kilo Code",
    what: "Fireworks provider models",
    year: "2025",
    url: "https://github.com/Kilo-Org/kilocode/pull/3653",
  },
  {
    project: "peon-ping",
    what: "Notification overlay position and click to focus",
    year: "2026",
    url: "https://github.com/PeonPing/peon-ping/pull/413",
  },
  {
    project: "SolidStart",
    what: "Setup notes for first time contributors",
    year: "2024",
    url: "https://github.com/solidjs/solid-start/pull/1430",
  },
];

export const CONTACT: Link[] = [
  { title: "LinkedIn", url: "https://www.linkedin.com/in/codyswartz/" },
  { title: "GitHub", url: "https://github.com/ctsstc" },
  { title: "StackOverflow", url: "https://stackoverflow.com/users/349659/cts-ae" },
  { title: "Last Decade's Site", url: "/wp" },
];
