---
title: Typography & layout
---

## Type families

Source Serif 4 is used for titles and long-form reading. IBM Plex Sans is used for navigation and interface text; IBM Plex Mono is reserved for code, dates and technical metadata. All fonts are self-hosted through Fontsource, retain the original SIL Open Font License, and are bundled locally.

| Role     | Size     | Line height | Weight  |
| -------- | -------- | ----------- | ------- |
| Display  | 40–56 px | 1.15        | 600     |
| H1       | 36–44 px | 1.2         | 600     |
| H2       | 32 px    | 1.3         | 600     |
| H3       | 24 px    | 1.35        | 600     |
| Article  | 19 px    | 1.75        | 400     |
| UI       | 16 px    | 1.6         | 400–600 |
| Metadata | 14 px    | 1.5         | 400     |
| Code     | 15 px    | 1.65        | 400     |

The values are generated from `packages/core/tokens.json` and exposed as `--viane-*` custom properties. Express sizes in rem and accommodate user overrides. Set reading measure to 68ch; the default site layout is 70rem (1120 px at 16px root). Prefer left-aligned text, meaningful headings, and restrained color. Never use font size or color as the only semantic distinction.

## Spacing

Use the shared `--viane-space-1` through `--viane-space-9` tokens: 4, 8, 12, 16, 24, 32, 48, 64 and 96 px at the default root size. Interactive targets are 44px where practical. Layout should reflow at 320 CSS px without horizontal page scrolling; code and genuinely two-dimensional diagrams may have a local scroll area.

## Slides

Use a 14px modular unit on the 960 × 540 reference canvas. Reserve 56px on either side for main content, 28px for the logo and footer, and 14px below the progress line. The scale of displayed slides must preserve readability for an audience. Avoid dense slides; a separate text reading mode is recommended for complete accessible publication.
