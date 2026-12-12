// All showcase projects live here. Add an entry to show a new project: the carousel,
// the logo collection and the hero categories all read from this list.

import pixelwaveLogo from "../../assets/riko_pro/pixelwave.svg";
import rikoLogo from "../../assets/owner_pro/favicon.svg";
import musicversLogo from "../../assets/owner_pro/musicvers.ico.svg";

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
  /** Optional project mark shown in the Selected Experiments collection. */
  logo?: string;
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
    id: "pixelwave",
    collection: "riko",
    name: "PIXELWAVE",
    description:
      "A pixel-art world shaped by the music already playing. PIXELWAVE detects your current track and turns local system audio into a living 16-bit landscape with a reactive visualizer.",
    category: "Motion",
    stack: ["JavaScript", "Python", "NumPy"],
    status: "In development",
    art: "waves",
    logo: pixelwaveLogo,
    url: "https://r4un4ksoni.github.io/PIXELWAVE/",
    repo: "https://github.com/R4un4kSoni/PIXELWAVE",
    sample: false,
  },
  {
    id: "grafi",
    collection: "riko",
    name: "Grafi",
    description:
      "A CSV visualization and dataset intelligence web app. Explore data with seven chart styles, compare datasets, inspect statistics and correlations, and export charts as PNGs.",
    category: "Art",
    stack: ["JavaScript", "Chart.js", "Flask", "Python", "pandas"],
    status: "In development",
    art: "grid",
    url: "https://github.com/R4un4kSoni/Grafi",
    repo: "https://github.com/R4un4kSoni/Grafi",
    sample: false,
  },
  {
    id: "riko-site",
    collection: "founder",
    name: "RIKO",
    description:
      "An independent creative studio exploring software, web experiences, creative technology, and experimental design.",
    category: "Identity",
    stack: ["React", "TypeScript", "TanStack Start"],
    status: "Live",
    art: "orbit",
    logo: rikoLogo,
    url: "https://r4un4ksoni.github.io/RIKO/",
    repo: "https://github.com/R4un4kSoni/RIKO",
    sample: false,
  },
  {
    id: "musicvers",
    collection: "founder",
    name: "MusicVers",
    description:
      "A local-first desktop and browser music player built with Python, pywebview, VLC, and the musicVer web app. It includes music discovery, a personal library, playlists, synced lyrics, and desktop playback.",
    category: "Motion",
    stack: ["Python", "JavaScript", "pywebview", "VLC"],
    status: "In development",
    art: "stack",
    logo: musicversLogo,
    url: "https://r4un4ksoni.github.io/MusicVers/",
    repo: "https://github.com/R4un4kSoni/MusicVers",
    sample: false,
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
