---
title: Installation
---

## Working with the repository

This version is a workspace release candidate; the npm names below are proposed and have not yet been published.

```bash
corepack enable
pnpm install --frozen-lockfile
pnpm dev
pnpm slides
```

The workspace pins its pnpm version; use Node.js 24 LTS. The first command is unnecessary if pnpm is already installed. Dependencies are resolved using the lockfile. Fonts are installed via Fontsource and shipped as local WOFF2 assets by the build.

## Docker

Docker Engine or Docker Desktop with the Compose plugin can run the workspace without installing Node.js or pnpm on the host. Dependencies are kept in Docker volumes; generated site files remain in the repository's `dist/` directory.

```bash
docker compose run --rm workspace pnpm install --frozen-lockfile
docker compose run --rm workspace pnpm build
```

To run the documentation or slide showcase in a container:

```bash
docker compose up -d workspace
docker compose exec workspace pnpm dev       # http://localhost:4321
docker compose exec workspace pnpm slides    # http://localhost:3030
docker compose exec workspace pnpm preview   # http://localhost:4173 (after build)
docker compose down
```

The repository also includes a Dev Container configuration for VS Code-compatible editors.

## Consuming Viane in Astro

Once the packages have been published, install the matching versions. In the monorepo, use `workspace:*` instead.

```bash
pnpm add @rizzello/viane-core @rizzello/viane-astro
```

```astro
---
import '@rizzello/viane-core/styles/index.css';
import Brand from '@rizzello/viane-astro/Brand';
import SkipLink from '@rizzello/viane-astro/SkipLink';
import { patterns } from '@rizzello/viane-core';
---

<html lang="en">
  <body class="viane">
    <SkipLink />
    <header>
      <Brand
        name="Paolo Rizzello"
        tagline="Software Engineer"
        pattern={patterns.glider}
        animation="game-of-life"
      />
    </header>
    <main id="main-content">
      <slot />
    </main>
  </body>
</html>
```

The theme follows the user's OS preference unless `data-theme="light"` or `data-theme="dark"` is set on the root. The `ThemeSwitcher` stores that explicit preference locally. Set it before first paint in the final site layout.

## Build

```bash
pnpm build
pnpm test
pnpm test:browser
pnpm preview
```

The assembled documentation and presentation showcase are written to `dist/`. `pnpm preview` serves the assembled site at `http://localhost:4173/`. For a deployment under a subpath, set `VIANE_BASE` consistently during the build and preview; set `VIANE_SITE` to the site's origin.
