export type LegalListItem = string | { term: string; text: string };

export type LegalBlock =
  | { type: "paragraph"; text: string }
  | { type: "subheading"; text: string }
  | { type: "bullets"; items: LegalListItem[] }
  | { type: "numbered"; items: LegalListItem[] }
  | { type: "contact" };

export interface LegalSection {
  id: string;
  title: string;
  blocks: LegalBlock[];
}
