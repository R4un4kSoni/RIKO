// All showcase projects live here. Add an entry to show a new project: the carousel,
// the logo collection and the hero categories all read from this list.
//
// The four entries below are SAMPLES (sample: true). Replace them with real work.

export type CollectionId = "riko" | "founder";
export type ProjectCategory = "Identity" | "Motion" | "Art";
export type ArtVariant = "orbit" | "waves" | "grid" | "stack";

export interface Project {
  id: string;
  collection: CollectionId;
  name: string;
  description: string;
  category: ProjectCategory;
  stack: string[];
  status: string;
  /** Generated artwork used until a real screenshot is added in `image`. */
  art: ArtVariant;
  /** Optional screenshot or artwork URL. */
  image?: string;
  /** Link for the "View project" action. */
  url?: string;
  /** GitHub repository link. */
  repo?: string;
  sample: boolean;
}

export const collections: Record<CollectionId, { title: string; short: string; note: string }> = {
  riko: {
    title: "RIKO Projects",
    short: "RIKO",
    note: "Work developed and presented under the studio.",
  },
  founder: {
    title: "Founder Projects",
    short: "R4un4kSoni",
    note: "Independent projects, experiments and personal development work.",
  },
};

export const projects: Project[] = [
  {
    id: "riko-sample-01",
    collection: "riko",
    name: "Studio Sample 01",
    description: "Sample entry. Replace with a short description of a RIKO studio project.",
    category: "Identity",
    stack: ["Add stack"],
    status: "Sample",
    art: "orbit",
    sample: true,
  },
  {
    id: "riko-sample-02",
    collection: "riko",
    name: "Studio Sample 02",
    description: "Sample entry. Replace with a short description of a RIKO studio project.",
    category: "Motion",
    stack: ["Add stack"],
    status: "Sample",
    art: "waves",
    sample: true,
  },
  {
    id: "founder-sample-01",
    collection: "founder",
    name: "Founder Sample 01",
    description: "Sample entry. Replace with a short description of an independent project.",
    category: "Art",
    stack: ["Add stack"],
    status: "Sample",
    art: "grid",
    sample: true,
  },
  {
    id: "founder-sample-02",
    collection: "founder",
    name: "Founder Sample 02",
    description: "Sample entry. Replace with a short description of an independent project.",
    category: "Motion",
    stack: ["Add stack"],
    status: "Sample",
    art: "stack",
    sample: true,
  },
];

export const categories: { id: ProjectCategory; blurb: string }[] = [
  { id: "Identity", blurb: "Explore identity and creative work." },
  { id: "Motion", blurb: "Explore motion and interactive projects." },
  { id: "Art", blurb: "Explore experimental visual directions." },
];

/** Signed distance of a card from the front of the stack, wrapped so cards cycle. */
export function stackOffset(index: number, position: number, count: number): number {
  if (count <= 0) return 0;
  const d = index - position;
  return ((((d + 0.5) % count) + count) % count) - 0.5;
}
