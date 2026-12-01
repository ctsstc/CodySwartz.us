import type { Link } from "./run";

export type ListItem = { title: string; url?: string };

export type LinkGroup = { header: string; links: ListItem[] };

export const name = "Cody Swartz";

export const title = "Cody Swartz, senior developer from Bend, Oregon";

export const description =
  "Cody Swartz is a senior developer born and raised in Bend, Oregon, who likes to snowboard, play video games and travel.";

export const intro =
  "I'm a senior developer born and raised in Bend, Oregon. When I'm not busy working, I like to snowboard, play video games, or travel around. These days I'm working with the Uptech Studio crew.";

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
      {
        title: "Discord Chat with Logic Happens",
        url: "https://github.com/LogicHappens",
      },
    ],
  },
  { header: "Social & Community", links: profiles },
  {
    header: "Side Projects & Dreams",
    links: [
      {
        title: "Kumoricon Website & IT Crew",
        url: "https://www.kumoricon.org/",
      },
      { title: "Happy Hour" },
      { title: "EZ Menu & Delivery" },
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
