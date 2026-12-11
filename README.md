# RIKO

RIKO is an independent creative studio exploring software, web experiences, creative technology, and experimental design. This site is built with React and TanStack Start, with project and studio content kept in `src/data/`.

## Run locally

Requirements: Node.js 22 or newer and [Bun](https://bun.sh/).

```sh
git clone https://github.com/R4un4kSoni/RIKO.git
cd RIKO
bun install --frozen-lockfile
bun run dev
```

Open the local URL printed by Vite. The app uses `/RIKO/` as its base path to match the GitHub Pages project URL.

## Build

```sh
bun run build
```

The static site is generated in `.output/public/`.

## Publish

Build the static site with `bun run build`, then publish the contents of `.output/public/` to the `gh-pages` branch.

In the repository's **Settings → Pages**, select **Deploy from a branch**, then choose `gh-pages` and `/(root)`. The site will be available at [https://r4un4ksoni.github.io/RIKO/](https://r4un4ksoni.github.io/RIKO/).

## Project structure

- Studio copy and settings: `src/data/config.ts`
- Project entries: `src/data/projects.ts`
- Social links: `src/data/social.ts`
- Page sections: `src/components/riko/`
- Home page composition: `src/routes/index.tsx`

## Stack

- React and TypeScript
- TanStack Start and TanStack Router
- Tailwind CSS
- Three.js hero artwork, loaded in the browser with a non-WebGL fallback
