# Architecture

Viane is a pnpm monorepo. Its design foundations are shared by Astro documentation, reusable Astro components and a Slidev theme.

## Packages and applications

- `packages/core`: source tokens in `tokens.json`, generated CSS and themes, fonts, brand geometry, and Shiki and Mermaid configuration. `scripts/generate.mjs` produces the derived styles.
- `packages/astro`: Astro components consuming core tokens and styles. Consumers load `@rizzello/viane-core/styles/index.css` and provide a `.viane` scope.
- `packages/slidev-theme`: Vue components, layouts and styling for Slidev, using the same foundation.
- `apps/docs`: Astro/Starlight documentation, examples and page patterns. It consumes workspace packages directly.
- `apps/slidev-showcase`: a deck exercising the Slidev theme.
- `tests`: token contrast and geometry checks, plus Playwright and axe checks against the assembled site.

## Build and preview

`pnpm build` generates tokens, runs unit tests, builds the docs and the Slidev showcase, and runs `scripts/assemble.mjs`. The resulting `dist/` contains the docs at the root and slides under `showcase/`. `pnpm preview` serves that directory; `VIANE_BASE` and `VIANE_SITE` control deployment paths and origin.

Docker Compose mounts the workspace and keeps dependencies in named volumes. GitHub Actions installs from the frozen lockfile, builds, verifies generated output, and runs the browser suite; the Pages workflow publishes the assembled artifact after validation.

`patches/slidev-client-54.0.0.patch` fixes nested interactive controls and keyboard dismissal in Slidev's built-in menus. The lockfile applies it to the pinned client version; review and remove or update the patch when upgrading Slidev.

## Accessibility and security

WCAG 2.2 AA is a target, not a conformance claim. Automated checks supplement the manual audit in `apps/docs/src/content/docs/accessibility.md`. The docs currently use Starlight and some dependencies that generate inline scripts and styles: a restrictive CSP needs an explicit compatibility review across the complete build and deployment host.

The scoped packages are workspace packages and are not assumed to be published. Package publication, versioning and hosting are separate release decisions.
