import type { APIRoute } from "astro";
import { intro, type ListItem, linkGroups, name } from "../data/home";
import {
  COMMUNITY,
  CONTACT,
  type Group,
  JOURNEY,
  type Link,
  PROJECTS,
  type Project,
  STACK_OVERFLOW,
  type Stop,
  TRAIL_KEY,
  UPSTREAM,
  type Upstream,
} from "../data/run";
import { SECTIONS } from "../data/sections";

type Site = URL | undefined;

const UPSTREAM_HEADING = "Fixes sent upstream";
const STACK_OVERFLOW_HEADING = "Answers on Stack Overflow";

const paragraphs = (parts: (string | undefined)[]) =>
  parts.filter(Boolean).join("\n\n");

const markdownLink = (site: Site, { title, url }: Link) =>
  `[${title}](${new URL(url, site).href})`;

const listItem = (site: Site, { title, url }: ListItem) =>
  url ? `- ${markdownLink(site, { title, url })}` : `- ${title}`;

const linkList = (site: Site, links: Link[]) =>
  links.map((link) => `- ${markdownLink(site, link)}`).join("\n");

const project = (
  site: Site,
  { name, kind, year, outcome, stack, links }: Project,
) =>
  paragraphs([
    `### ${name}`,
    `${TRAIL_KEY[kind]}, ${year}. ${outcome}`,
    `Stack: ${stack.join(", ")}`,
    linkList(site, links),
  ]);

const stop = (
  site: Site,
  { year, title, org, years, detail, roles, turningPoint, link }: Stop,
) =>
  paragraphs([
    `### ${year}: ${title}`,
    `${years === year ? org : `${org}, ${years}`}. ${detail}`,
    turningPoint && `Turning point: ${turningPoint}.`,
    roles
      ?.map((role) => `- ${role.title}, ${role.years}: ${role.detail}`)
      .join("\n"),
    link && markdownLink(site, link),
  ]);

const group = (site: Site, { name, role, years, detail, links }: Group) =>
  paragraphs([
    `### ${name}`,
    `${years ? `${role}, ${years}` : role}. ${detail}`,
    linkList(site, links),
  ]);

const upstreamFix = ({ project, what, years, merged, url }: Upstream) =>
  `- [${project}](${url}): ${what} (${merged > 1 ? `${years}, ${merged} merged` : years})`;

const stackOverflow = (site: Site) => {
  const { figures, badges, topAnswer, profile, since, countedIn } =
    STACK_OVERFLOW;
  const figureList = figures.map(({ value, label }) => `- ${value} ${label}`);
  const badgeList = Object.entries(badges)
    .map(([kind, count]) => `${count} ${kind}`)
    .join(", ");

  return paragraphs([
    `### ${STACK_OVERFLOW_HEADING}`,
    [...figureList, `- Badges: ${badgeList}`].join("\n"),
    `Built up since ${since}. Top answer, with ${topAnswer.votes} votes: ${markdownLink(site, { title: topAnswer.summary, url: topAnswer.url })}.`,
    `Counted in ${countedIn}. ${markdownLink(site, { title: "Stack Overflow profile", url: profile })}`,
  ]);
};

const SECTION_BODY: Record<string, (site: Site) => string> = {
  work: (site) => paragraphs(PROJECTS.map((entry) => project(site, entry))),
  journey: (site) => paragraphs(JOURNEY.map((entry) => stop(site, entry))),
  community: (site) =>
    paragraphs([
      ...COMMUNITY.map((entry) => group(site, entry)),
      `### ${UPSTREAM_HEADING}`,
      UPSTREAM.map(upstreamFix).join("\n"),
      stackOverflow(site),
    ]),
  contact: (site) => linkList(site, CONTACT),
};

export const GET: APIRoute = ({ site }) => {
  const heroGroups = linkGroups.map(({ header, links }) =>
    paragraphs([
      `## ${header}`,
      links.map((link) => listItem(site, link)).join("\n"),
    ]),
  );
  const sections = SECTIONS.map(({ id, label }) =>
    paragraphs([`## ${label}`, SECTION_BODY[id](site)]),
  );

  const body = paragraphs([`# ${name}`, intro, ...heroGroups, ...sections]);

  return new Response(`${body}\n`, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
};
