# Viane

**Paolo Rizzello's Personal Design System**

Viane is a typography-first design system for technical publishing, documentation, and presentations. It provides shared foundations for `rizzello.dev` and technical talks while remaining adaptable to other identities.

- Neutral light and subtly cool dark themes, anchored by `#006B8C`.
- Source Serif 4, IBM Plex Sans and IBM Plex Mono, bundled locally.
- Configurable five-by-five glyph set with eight marks; a separate, optional Conway glider animation for the personal brand.
- Shared Astro and Slidev components, Shiki and Mermaid themes.
- Documentation with live components, brand playground and a sample Slidev deck.
- WCAG 2.2 AA target; automated contrast and component tests. No blanket conformance claim.

## Start locally

Requires Node.js 24 LTS and pnpm 11.25.0.

```bash
pnpm install --frozen-lockfile
pnpm dev              # Starlight documentation
pnpm slides           # Slidev showcase (port 3030)
pnpm build            # full static site in dist/
pnpm preview          # preview assembled output at http://localhost:4173
pnpm test             # contrast and geometry tests
pnpm exec playwright install chromium
pnpm test:browser     # production build required
pnpm format           # format supported source files
pnpm format:check     # check formatting without modifying files
```

## Docker and Dev Container

Docker Compose runs Node.js and pnpm inside the `workspace` container. The source and generated `dist/` directory stay in the repository; dependency directories and the pnpm store use named Docker volumes.

```bash
docker compose run --rm workspace pnpm install --frozen-lockfile
docker compose run --rm workspace pnpm build
```

For development, start the container and run either app inside it:

```bash
docker compose up -d workspace
docker compose exec workspace pnpm dev       # http://localhost:4321
docker compose exec workspace pnpm slides    # http://localhost:3030
docker compose exec workspace pnpm preview   # http://localhost:4173 (after build)
docker compose down
```

The `.devcontainer` configuration uses the same Compose service. Open the repository in a Dev Container to install dependencies automatically and edit/run the project inside the container. Docker Desktop or Docker Engine with the Compose plugin is required.

EditorConfig sets shared whitespace rules. Prettier formats Astro, MDX and other supported source files; generated files, the lockfile and the Slidev deck are excluded. The deck uses slide delimiters that Prettier's Markdown parser can change. Run formatter commands inside the workspace container with `docker compose exec workspace pnpm format` or `pnpm format:check`.

## Structure

```
packages/core           token source, generated CSS, fonts, brand, Shiki, Mermaid
packages/astro          reusable Astro components
packages/slidev-theme   Slidev theme and layouts
apps/docs               Starlight Markdown/MDX living documentation
apps/slidev-showcase    sample presentation using the theme
tests                   contrast, geometry and browser checks
scripts                 generate tokens and assemble static outputs
```

`packages/core/tokens.json` is the authoritative color, typography and presentation geometry source. Run `pnpm tokens` after modifications. Keep generated files in version control. The local package names are proposed; no npm publication is required to develop or build this monorepo.

## Documentation

Explore the [Viane documentation](https://viane.rizzello.dev/) for foundations, components, page patterns and the Slidev showcase.

## License

Design and documentation: **CC BY 4.0**. Software: **MIT**. Fonts: original OFL licenses. See `LICENSE` and `THIRD_PARTY_NOTICES.md` for exact scope and exclusions.
