import type { Link } from "./run";

export type ListItem = { title: string; url?: string };

export type LinkGroup = { header: string; links: ListItem[] };

export const name = "Cody Swartz";

export const title = "Cody Swartz, senior software engineer from Bend, Oregon";

// Shown to people, in search results and link previews.
export const description =
  "I'm a senior software engineer born and raised in Central Oregon and based in Bend. I like to snowboard, play video games and travel.";

// Read by machines out of context, so it names its subject.
export const summary =
  "Cody Swartz is a senior software engineer, born and raised in Central Oregon and based in Bend, who likes to snowboard, play video games and travel.";

export const jobTitle = "Senior Software Engineer";

export const intro =
  "I'm a senior software engineer born and raised in Central Oregon and based in Bend. When I'm not busy working, I like to snowboard, play video games, or travel around. These days I'm working with the Uptech Studio crew.";

export const profiles: Required<Link>[] = [
  { title: "LinkedIn", url: "https://www.linkedin.com/in/codyswartz/" },
  { title: "GitHub", url: "https://github.com/ctsstc" },
  {
    title: "StackOverflow",
    url: "https://stackoverflow.com/users/349659/cts-ae",
  },
];

export const linkGroups: LinkGroup[] = [
  {
    header: "What I'm Working On",
    links: [
      { title: "Uptech Studio", url: "https://www.uptechstudio.com/" },
      { title: "Cornerstone Pizza", url: "https://cornerstonepizza.net" },
      { title: "The YardStand", url: "https://theyardstand.com" },
      { title: "Gridcore, coming soon" },
    ],
  },
  {
    header: "Social & Community",
    links: [
      ...profiles,
      {
        title: "Deschutes Tech Guild",
        url: "https://www.deschutestechguild.com/",
      },
    ],
  },
  {
    header: "Side Projects & Dreams",
    links: [
      {
        title: "Pebble AeroPress Timer",
        url: "https://apps.repebble.com/aeropress-timer_cc90e8a3e8324eb1a31a90cd",
      },
      { title: "Cube Rule Oracle", url: "https://cube-rule-oracle.pages.dev" },
      {
        title: "Kumoricon Website & IT Crew",
        url: "https://www.kumoricon.org/",
      },
    ],
  },
  {
    header: "Places to Go & Things to See",
    links: [{ title: "Escape this continent" }],
  },
  {
    header: "Classically Trained",
    links: [{ title: "Last Decade's Site", url: "/wp" }],
  },
];
