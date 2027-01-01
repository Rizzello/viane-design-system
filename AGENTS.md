# Working on Viane

Viane is an Astro and Slidev design system for technical publishing. Read [ARCHITECTURE.md](ARCHITECTURE.md) before changing shared foundations or build flows.

- Treat `packages/core/tokens.json` as the source for generated tokens. Run `pnpm tokens` when it changes and commit the generated files.
- Preserve semantic HTML, keyboard access, visible focus, reduced motion and light/dark themes. Do not claim WCAG conformance without the manual audit described in the accessibility documentation.
- Use neutral example content outside the brand. Keep the glider aligned with the 20px grid and evolving by Conway's rules.
- Prefer Docker Compose for installation, builds and checks. The workspace uses Node 24 and the pnpm version pinned in `package.json`.
- Run `docker compose run --rm workspace pnpm build` for a full build and unit checks. Browser checks require Playwright Chromium and its system libraries; run `pnpm test:browser` against the assembled build. Report checks that cannot run.
- Update documentation and examples when public component APIs change. Do not assume workspace packages are published.
- Project-specific agent skills are under `.agents/skills/`; read the relevant `SKILL.md` for design system or CI work.
- For WCAG 2.2 audits and accessibility remediation, use `.agents/skills/wcag-22-aa/SKILL.md` alongside the project's accessibility audit tracker.
- Preserve privacy by design and by default: minimize data and browser storage, keep runtime assets local, and assess privacy implications before adding external services, tracking or new data collection. Update the privacy notice when behavior changes.
