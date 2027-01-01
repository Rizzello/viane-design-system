# @rizzello/viane-astro

Astro components for building editorial websites and technical documentation with Viane.

> This package name is reserved for a proposed release and is not published yet. Use it through this repository's pnpm workspace.

## Setup

Install the core package and Astro, then import the shared stylesheet once in the site layout:

```astro
---
import '@rizzello/viane-core/styles/index.css';
import Brand from '@rizzello/viane-astro/Brand';
import SkipLink from '@rizzello/viane-astro/SkipLink';
---

<body class="viane">
  <SkipLink />
  <header>
    <Brand name="Your name" tagline="Your role" />
  </header>
  <main id="main-content" tabindex="-1">
    <slot />
  </main>
</body>
```

Available components: `ArticleHeader`, `ArticlePreview`, `Brand`, `Button`, `Callout`, `CodeBlock`, `Diagram`, `ProjectPreview`, `ProjectSummary`, `SkipLink`, and `ThemeSwitcher`. The preview components suit archive and related-content lists; the header and summary components suit article and project detail pages. They use semantic HTML and Viane CSS custom properties. See the [component guide](https://github.com/Rizzello/viane-design-system/blob/main/apps/docs/src/content/docs/components.mdx) for examples and accessibility notes.

Package software is MIT licensed; this documentation is CC BY 4.0. Font licenses and third-party notices are documented in the repository root.
