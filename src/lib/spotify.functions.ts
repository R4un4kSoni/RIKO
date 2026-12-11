import { createServerFn } from "@tanstack/react-start";
import { loadSpotify } from "./spotify.server";

// Public read of the founder's public Spotify data. Returns "unconfigured" until the
// SPOTIFY_* secrets are set, so the page can show a setup state instead of fake data.
export const getSpotify = createServerFn({ method: "GET" }).handler(async () =>
  loadSpotify({
    clientId: process.env["SPOTIFY_CLIENT_ID"],
    clientSecret: process.env["SPOTIFY_CLIENT_SECRET"],
    userId: process.env["SPOTIFY_USER_ID"],
    refreshToken: process.env["SPOTIFY_REFRESH_TOKEN"],
  }),
);
