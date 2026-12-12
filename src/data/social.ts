// Social links. Leave `url` empty until the real link is supplied: the button then
// shows as "not linked yet" instead of pointing somewhere invented.
import { studio } from "./config";

export type SocialId = "instagram" | "discord" | "github";

export interface SocialLink {
  id: SocialId;
  label: string;
  url: string;
}

export const socialLinks: SocialLink[] = [
  { id: "instagram", label: "Instagram", url: "https://www.instagram.com/studio_rik0/" },
  { id: "discord", label: "Discord", url: "https://discord.com/users/1251564214062026914" },
  { id: "github", label: "GitHub", url: studio.githubUrl },
];
