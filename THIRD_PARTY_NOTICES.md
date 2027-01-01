# Third-party notices

Viane uses the following direct third-party dependencies. Copyright and license notices remain with their distributions; consult the lockfile and dependency packages for transitive dependencies.

- Source Serif 4 — Adobe; SIL Open Font License 1.1. See `LICENSES/OFL-SourceSerif4.txt`.
- IBM Plex Sans and IBM Plex Mono — IBM; SIL Open Font License 1.1. See `LICENSES/OFL-IBMPlexSans.txt` and `LICENSES/OFL-IBMPlexMono.txt`.
- Fontsource — packaging of fonts, retaining original font licenses.
- Astro, Starlight, Shiki, Mermaid, Vue, Slidev — upstream software under their respective licenses.
- Playwright and axe-core — development/test dependencies under their respective licenses.

Conway's Game of Life is implemented independently from its mathematical rules. The glider is a known configuration, also used as a community emblem; Viane claims no exclusive right to that mathematical configuration.

The CC BY and MIT legal texts in `LICENSES/` are drawn from the SPDX license list. Do not remove upstream notices when redistributing dependencies or fonts. The assembled static site includes a copy of the font license texts.

# WCAG accessibility agent skill

`.agents/skills/wcag-22-aa/SKILL.md` is adapted from [84EM's WCAG 2.2 AA accessibility skill](https://github.com/84emllc/claude-wcag-skill), commit `792755fef05b863fc27c71cf808e6b64e599ac8f`, under the MIT license in that directory. The vendored W3C document and unrelated upstream files were removed; the skill links to the official W3C sources.
