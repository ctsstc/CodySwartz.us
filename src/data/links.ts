export interface Link {
  title: string;
  url?: string;
}

export const SOCIAL_LINKS = [
  { title: "LinkedIn", url: "https://www.linkedin.com/in/codyswartz/" },
  { title: "GitHub", url: "https://github.com/ctsstc" },
  {
    title: "StackOverflow",
    url: "https://stackoverflow.com/users/349659/cts-ae",
  },
] satisfies Required<Link>[];
