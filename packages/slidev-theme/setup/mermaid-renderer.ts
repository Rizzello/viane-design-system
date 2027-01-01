import { defineMermaidRendererSetup } from '@slidev/types';
import mermaid from 'mermaid';
import light from '@rizzello/viane-core/mermaid/light.json';
import dark from '@rizzello/viane-core/mermaid/dark.json';

// Slidev caches the normal Mermaid setup. Render per color scheme instead,
// serializing Mermaid's global configuration and waiting for the local fonts.
let sequence = 0;
let queue: Promise<unknown> = Promise.resolve();
export default defineMermaidRendererSetup(() => (code, options) => {
  const task = queue.then(async () => {
    await document.fonts.ready;
    const config = options.theme === 'dark' ? dark : light;
    mermaid.initialize({ ...config, startOnLoad: false } as any);
    const { svg } = await mermaid.render(`viane-slide-diagram-${++sequence}`, code);
    return svg;
  });
  queue = task.catch(() => {});
  return task;
});
