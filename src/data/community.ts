export interface CommunityItem {
  name: string;
  line: string;
  url: string;
}

export interface CommunityGroup {
  heading: string;
  items: CommunityItem[];
}

export const COMMUNITY: CommunityGroup[] = [
  {
    heading: "Around Oregon",
    items: [
      {
        name: "Kumoricon",
        line: "IT crew and website for the anime convention.",
        url: "https://www.kumoricon.org/",
      },
      {
        name: "Deschutes Tech Guild",
        line: "Organizer since 2025: monthly events, speakers and hack nights.",
        url: "https://github.com/deschutes-tech-guild",
      },
      {
        name: "BendJS",
        line: "Organizer of the Bend JavaScript meetup from 2017 to 2025.",
        url: "https://github.com/BendJS",
      },
      {
        name: "OSU Cascades Tech Club",
        line: "Maintainer of hackbot, the club's Discord bot, from 2017 to 2020.",
        url: "https://github.com/osu-cascades/hackbot",
      },
      {
        name: "Safeway coupon clicker talk",
        line: "A 2025 Deschutes Tech Guild talk on automating coupons with devtools.",
        url: "https://github.com/ctsstc/2025-dtg-safeway-clicker-presentation",
      },
    ],
  },
  {
    heading: "Open source",
    items: [
      {
        name: "RustDesk",
        line: "A toolbar button that opens the web console from the address book.",
        url: "https://github.com/rustdesk/rustdesk/pull/16680",
      },
      {
        name: "Payload CMS",
        line: "A fix for MCP plugin tools crashing under TypeScript 6.",
        url: "https://github.com/payloadcms/payload/pull/17109",
      },
      {
        name: "Kilo Code",
        line: "Fireworks provider models, including GLM 4.6 and Kimi K2 Thinking.",
        url: "https://github.com/Kilo-Org/kilocode/pull/3653",
      },
      {
        name: "The Marvellous Suspender",
        line: "Six pull requests reworking tab screenshot previews.",
        url: "https://github.com/gioxx/MarvellousSuspender/pull/516",
      },
      {
        name: "peon-ping",
        line: "Notification placement, iTerm2 click to focus and an all screens option.",
        url: "https://github.com/PeonPing/peon-ping/pull/413",
      },
    ],
  },
];
