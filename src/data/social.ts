// Social links. Leave `url` empty until the real link is supplied: the button then
// shows as "not linked yet" instead of pointing somewhere invented.
import { studio } from "./config";

export type SocialId = "instagram" | "discord" | "x" | "github";

export interface SocialLink {
  id: SocialId;
  label: string;
  url: string;
}

export const socialLinks: SocialLink[] = [
  { id: "instagram", label: "Instagram", url: "" }, // EDIT: add Instagram profile URL
  { id: "discord", label: "Discord", url: "" }, // EDIT: add Discord invite or profile URL
  { id: "x", label: "X", url: "" }, // EDIT: add X profile URL
  { id: "github", label: "GitHub", url: studio.githubUrl },
];
