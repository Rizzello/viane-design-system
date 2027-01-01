import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import light from '@rizzello/viane-core/shiki/light.json' with { type: 'json' };
import dark from '@rizzello/viane-core/shiki/dark.json' with { type: 'json' };

const base = process.env.VIANE_BASE || '/';

export default defineConfig({
  site: process.env.VIANE_SITE || 'https://viane.rizzello.dev',
  base,
  integrations: [
    starlight({
      title: 'Viane',
      description:
        'Paolo Rizzello’s personal design system for technical publishing and presentations.',
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/Rizzello/viane-design-system',
        },
      ],
      customCss: ['./src/styles/viane.css'],
      components: {
        SiteTitle: './src/components/SiteTitle.astro',
        PageTitle: './src/components/PageTitle.astro',
        Footer: './src/components/Footer.astro',
      },
      expressiveCode: false,
      sidebar: [
        {
          label: 'Getting started',
          items: [
            { label: 'Overview', slug: 'overview' },
            { label: 'Installation', slug: 'installation' },
          ],
        },
        {
          label: 'Foundations',
          items: [
            { label: 'Colors', slug: 'colors' },
            { label: 'Typography & layout', slug: 'typography' },
            { label: 'Brand', slug: 'brand' },
            { label: 'Accessibility', slug: 'accessibility' },
          ],
        },
        {
          label: 'Components',
          items: [
            { label: 'Web components', slug: 'components' },
            { label: 'Code & diagrams', slug: 'technical' },
          ],
        },
        {
          label: 'Page patterns',
          items: [
            { label: 'Layouts', slug: 'layouts' },
            { label: 'UI shell', slug: 'ui-shell' },
          ],
        },
        {
          label: 'Presentations',
          items: [
            { label: 'Slidev theme', slug: 'presentations' },
            { label: 'Slide showcase', link: 'showcase/' },
          ],
        },
        {
          label: 'Project',
          items: [
            { label: 'Privacy', slug: 'privacy' },
            { label: 'Licensing', slug: 'licensing' },
            { label: 'Roadmap', slug: 'roadmap' },
          ],
        },
      ],
    }),
  ],
  markdown: {
    // MDX currently reads this legacy flag from Astro's Markdown configuration.
    gfm: true,
    shikiConfig: { themes: { light, dark }, defaultColor: false },
  },
});
