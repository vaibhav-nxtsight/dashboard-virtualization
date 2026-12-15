export const sectionIds = [
  "overview",
  "catalog",
  "sources",
  "comparison",
  "india",
  "market",
] as const;

export type SectionId = (typeof sectionIds)[number];

export function isSectionId(value: string): value is SectionId {
  return sectionIds.some((sectionId) => sectionId === value);
}
