export type SectionId = "work" | "journey" | "community" | "contact";

export interface SectionInfo {
  id: SectionId;
  label: string;
}

export const SECTIONS: SectionInfo[] = [
  { id: "work", label: "Work" },
  { id: "journey", label: "Journey" },
  { id: "community", label: "Community" },
  { id: "contact", label: "Contact" },
];

export const timelineName = (id: SectionId) => `--section-${id}`;
