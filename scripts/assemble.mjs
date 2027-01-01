import { cpSync, rmSync, mkdirSync, writeFileSync } from 'node:fs';
const root = new URL('../', import.meta.url);
const dist = new URL('dist/', root);
rmSync(dist, { recursive: true, force: true });
mkdirSync(dist, { recursive: true });
cpSync(new URL('apps/docs/dist/', root), dist, { recursive: true });
cpSync(new URL('apps/slidev-showcase/dist/', root), new URL('showcase/', dist), {
  recursive: true,
});
writeFileSync(new URL('.nojekyll', dist), '');

mkdirSync(new URL('licenses/', dist), { recursive: true });
cpSync(new URL('LICENSES/', root), new URL('licenses/', dist), { recursive: true });
cpSync(new URL('THIRD_PARTY_NOTICES.md', root), new URL('licenses/THIRD_PARTY_NOTICES.md', dist));

// Machine-readable navigation, not a crawler permission or indexing guarantee.
const origin = process.env.VIANE_SITE || 'https://viane.rizzello.dev';
const base = process.env.VIANE_BASE || '/';
const link = (slug) => new URL(`${base}${slug}/`, origin).href;
writeFileSync(
  new URL('llms.txt', dist),
  `# Viane — Personal Design System\n\n> Paolo Rizzello's typography-first design system for technical publishing, open-source projects and presentations.\n\nDesign and documentation: CC BY 4.0, except reserved identity marks and third-party material. Software: MIT.\n\n## Documentation\n\n${[
    ['Overview', 'overview'],
    ['Installation', 'installation'],
    ['Colors', 'colors'],
    ['Typography and layout', 'typography'],
    ['Brand', 'brand'],
    ['Accessibility', 'accessibility'],
    ['Privacy', 'privacy'],
    ['Web components', 'components'],
    ['Code and diagrams', 'technical'],
    ['Layouts', 'layouts'],
    ['UI shell', 'ui-shell'],
    ['Slidev theme', 'presentations'],
    ['Licensing', 'licensing'],
  ]
    .map(([label, slug]) => `- [${label}](${link(slug)})`)
    .join('\n')}\n\n- [Source repository](https://github.com/Rizzello/viane-design-system)\n`,
);
