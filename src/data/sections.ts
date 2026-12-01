export type Section = { id: string; label: string };

export const SECTIONS: Section[] = [
  { id: "work", label: "Work" },
  { id: "journey", label: "Journey" },
  { id: "community", label: "Community" },
  { id: "contact", label: "Contact" },
];

export const timelineName = (id: string) => `--run-${id}`;

export const viewTimelineStyle = (id: string) =>
  `view-timeline-name: ${timelineName(id)}`;

export const TIMELINE_SCOPE_STYLE = `timeline-scope: ${SECTIONS.map(({ id }) => timelineName(id)).join(", ")}`;
