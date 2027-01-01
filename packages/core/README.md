# @rizzello/viane-core

Shared foundations for the Viane design system: semantic color tokens, typography styles, brand geometry, and Shiki and Mermaid themes.

> This package name is reserved for a proposed release and is not published yet. Use it through this repository's pnpm workspace.

## Use

```js
import { patterns, markRects } from '@rizzello/viane-core';
import '@rizzello/viane-core/styles/index.css';
```

`tokens.json` is the source of truth for colors, typography, slide geometry, and brand patterns. Generated styles and themes are checked in; run `pnpm tokens` from the repository root after changing tokens.

Package software is MIT licensed; this documentation is CC BY 4.0. Bundled fonts retain their SIL Open Font License terms. See the repository's `THIRD_PARTY_NOTICES.md` for attribution.
