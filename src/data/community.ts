import type { Link } from "./work";

export type CommunityRole = {
  role: string;
  name: string;
  years?: string;
  detail: string;
  link?: Link;
};

export const COMMUNITY: CommunityRole[] = [
  {
    role: "Organizer",
    name: "Deschutes Tech Guild",
    years: "since 2025",
    detail:
      "Monthly events, speakers, hack nights and recordings. Gave a 2025 talk on automating coupon clipping with devtools.",
    link: {
      title: "Talk notes",
      url: "https://github.com/ctsstc/2025-dtg-safeway-clicker-presentation",
    },
  },
  {
    role: "Organizer",
    name: "BendJS",
    years: "2017 to 2025",
    detail: "Monthly meetups, speakers, sponsors and the meetup's website.",
  },
  {
    role: "IT crew",
    name: "Kumoricon",
    detail: "Website and IT for the anime convention.",
    link: { title: "kumoricon.org", url: "https://www.kumoricon.org/" },
  },
  {
    role: "Lead contributor",
    name: "OSU Cascades Tech Club hackbot",
    years: "2017 to 2020",
    detail:
      "221 commits and 30 merged pull requests on the club's Discord bot, including its move to TypeScript.",
    link: {
      title: "hackbot",
      url: "https://github.com/osu-cascades/hackbot",
    },
  },
];

export const UPSTREAM: Link[] = [
  {
    title: "RustDesk",
    url: "https://github.com/rustdesk/rustdesk/pull/16680",
  },
  {
    title: "Payload CMS",
    url: "https://github.com/payloadcms/payload/pull/17109",
  },
  {
    title: "Kilo Code",
    url: "https://github.com/Kilo-Org/kilocode/pull/3653",
  },
  {
    title: "The Marvellous Suspender",
    url: "https://github.com/gioxx/MarvellousSuspender/pull/516",
  },
  {
    title: "howler.js",
    url: "https://github.com/goldfire/howler.js/pull/1005",
  },
];
