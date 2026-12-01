import type { APIRoute } from "astro";
import { description, intro, name, profiles } from "../data/home";

const MARKDOWN_MIRROR_PATH = "/index.md";

export const GET: APIRoute = ({ site }) => {
  const profileLinks = profiles.map(({ title, url }) => `- [${title}](${url})`);
  const mirrorUrl = new URL(MARKDOWN_MIRROR_PATH, site).href;

  const body = [
    `# ${name}`,
    `> ${description}`,
    intro,
    `## Profiles\n\n${profileLinks.join("\n")}`,
    `## Pages\n\n- [Home page](${mirrorUrl}): the full home page as Markdown`,
  ].join("\n\n");

  return new Response(`${body}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
