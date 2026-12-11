// Server-only Spotify access. Credentials come from secrets and never reach the browser.

export interface SpotifyPlaylist {
  id: string;
  name: string;
  description: string;
  image: string | null;
  url: string;
}

export interface SpotifyTrack {
  id: string;
  name: string;
  artists: string;
  image: string | null;
  url: string;
}

export type SpotifyResult =
  | { status: "unconfigured" }
  | { status: "error" }
  | { status: "ok"; playlists: SpotifyPlaylist[]; tracks: SpotifyTrack[] };

interface Env {
  clientId?: string | undefined;
  clientSecret?: string | undefined;
  userId?: string | undefined;
  refreshToken?: string | undefined;
}

interface RawImage {
  url?: string;
}

async function getToken(env: Required<Pick<Env, "clientId" | "clientSecret">>, body: string) {
  const res = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      Authorization: `Basic ${btoa(`${env.clientId}:${env.clientSecret}`)}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body,
  });
  if (!res.ok) throw new Error(`Spotify token request failed: ${res.status}`);
  const json = (await res.json()) as { access_token?: string };
  if (!json.access_token) throw new Error("Spotify token missing");
  return json.access_token;
}

async function getJson(url: string, token: string): Promise<unknown> {
  const res = await fetch(url, { headers: { Authorization: `Bearer ${token}` } });
  if (!res.ok) throw new Error(`Spotify request failed: ${res.status}`);
  return res.json();
}

const firstImage = (images: RawImage[] | null | undefined) => images?.[0]?.url ?? null;

export async function loadSpotify(env: Env): Promise<SpotifyResult> {
  const { clientId, clientSecret, userId, refreshToken } = env;
  if (!clientId || !clientSecret || (!userId && !refreshToken)) return { status: "unconfigured" };

  try {
    const creds = { clientId, clientSecret };
    let playlists: SpotifyPlaylist[] = [];
    let tracks: SpotifyTrack[] = [];

    if (userId) {
      const token = await getToken(creds, "grant_type=client_credentials");
      const data = (await getJson(
        `https://api.spotify.com/v1/users/${encodeURIComponent(userId)}/playlists?limit=6`,
        token,
      )) as {
        items?: Array<{
          id: string;
          name: string;
          description?: string | null;
          public?: boolean | null;
          images?: RawImage[] | null;
          external_urls?: { spotify?: string };
        } | null>;
      };
      playlists = (data.items ?? [])
        .filter((p): p is NonNullable<typeof p> => !!p && p.public !== false)
        .map((p) => ({
          id: p.id,
          name: p.name,
          description: (p.description ?? "").replace(/<[^>]+>/g, ""),
          image: firstImage(p.images),
          url: p.external_urls?.spotify ?? `https://open.spotify.com/playlist/${p.id}`,
        }));
    }

    if (refreshToken) {
      const token = await getToken(
        creds,
        `grant_type=refresh_token&refresh_token=${encodeURIComponent(refreshToken)}`,
      );
      const data = (await getJson(
        "https://api.spotify.com/v1/me/top/tracks?limit=6&time_range=short_term",
        token,
      )) as {
        items?: Array<{
          id: string;
          name: string;
          artists?: Array<{ name: string }>;
          album?: { images?: RawImage[] | null };
          external_urls?: { spotify?: string };
        }>;
      };
      tracks = (data.items ?? []).map((t) => ({
        id: t.id,
        name: t.name,
        artists: (t.artists ?? []).map((a) => a.name).join(", "),
        image: firstImage(t.album?.images),
        url: t.external_urls?.spotify ?? `https://open.spotify.com/track/${t.id}`,
      }));
    }

    return { status: "ok", playlists, tracks };
  } catch (error) {
    console.error("Spotify load failed", error);
    return { status: "error" };
  }
}
