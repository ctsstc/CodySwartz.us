import type { APIRoute } from "astro";
import { intro, type ListItem, linkGroups, name } from "../data/home";

export const GET: APIRoute = ({ site }) => {
  const listItem = ({ title, url }: ListItem) =>
    url ? `- [${title}](${new URL(url, site).href})` : `- ${title}`;

  const sections = linkGroups.map(
    ({ header, links }) => `## ${header}\n\n${links.map(listItem).join("\n")}`,
  );

  const body = [`# ${name}`, intro, ...sections].join("\n\n");

  return new Response(`${body}\n`, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
};
