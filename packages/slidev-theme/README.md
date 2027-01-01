# @rizzello/slidev-theme-viane

A Slidev theme for technical talks, with editorial typography, semantic light and dark palettes, reusable layouts, and subtle modular decoration.

> This package name is reserved for a proposed release and is not published yet. Use it through this repository's pnpm workspace.

## Setup

Add the theme to a Slidev deck's frontmatter:

```yaml
---
theme: '@rizzello/slidev-theme-viane'
colorSchema: auto
canvasWidth: 960
aspectRatio: 16/9
fonts:
  provider: none
---
```

Available layouts: `cover`, `section`, `default`, `two-cols`, `code`, `diagram`, `quote`, `statement`, `references`, and `end`. Import the package stylesheet only when composing a custom theme shell; the theme setup applies its styles automatically.

Use the Mosaic mark by default. A talk may opt into its own identity using the `brand` and 25-cell `mark` frontmatter values. See the [presentation guide](https://github.com/Rizzello/viane-design-system/blob/main/apps/docs/src/content/docs/presentations.mdx) for geometry and publishing guidance.

Package software is MIT licensed; this documentation is CC BY 4.0. Font licenses and third-party notices are documented in the repository root.
