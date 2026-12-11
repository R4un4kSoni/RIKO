// The site's accent colours, in the order they rotate through sections and projects.
// The colours themselves are tokens in src/styles.css.
import { projects } from "@/data/projects";

export type Tone = "brand" | "sky" | "rose" | "sun" | "moss";

export const tones: Tone[] = ["brand", "sky", "rose", "sun", "moss"];

/** Solid background class per tone. */
export const toneBg: Record<Tone, string> = {
  brand: "bg-brand",
  sky: "bg-sky",
  rose: "bg-rose",
  sun: "bg-sun",
  moss: "bg-moss",
};

/** Soft tinted background class per tone. */
export const toneTint: Record<Tone, string> = {
  brand: "bg-brand/20",
  sky: "bg-sky/20",
  rose: "bg-rose/25",
  sun: "bg-sun/35",
  moss: "bg-moss/25",
};

export const toneAt = (index: number): Tone => tones[((index % tones.length) + tones.length) % tones.length] ?? "brand";

export const toneVar = (tone: Tone) => `var(--${tone})`;

/** Each project keeps one accent colour everywhere it appears. */
export function projectTone(id: string): Tone {
  return toneAt(Math.max(0, projects.findIndex((p) => p.id === id)));
}
