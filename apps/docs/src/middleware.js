import { defineMiddleware } from 'astro:middleware';
import { parse, parseFragment, serialize } from 'parse5';

const indicator = parseFragment(
  '<span aria-hidden="true"> ↗&#xFE0E;</span><span class="viane-new-tab-label"> (opens in a new tab)</span>',
).childNodes;

function attr(node, name) {
  return node.attrs?.find((item) => item.name === name)?.value;
}

function setAttr(node, name, value) {
  const existing = node.attrs.find((item) => item.name === name);
  if (existing) existing.value = value;
  else node.attrs.push({ name, value });
}

function updateLinks(node, origin, siteOrigin) {
  if (node.tagName === 'a' && attr(node, 'href')) {
    let url;
    try {
      url = new URL(attr(node, 'href'), origin);
    } catch {
      // Leave malformed and non-URL references untouched.
    }
    const external =
      url &&
      ['http:', 'https:'].includes(url.protocol) &&
      url.origin !== origin &&
      url.origin !== siteOrigin &&
      url.origin !== 'https://rizzello.dev';
    if (external || attr(node, 'target')?.toLowerCase() === '_blank') {
      setAttr(node, 'target', '_blank');
      const rel = new Set((attr(node, 'rel') || '').split(/\s+/).filter(Boolean));
      rel.add('noopener');
      rel.add('noreferrer');
      setAttr(node, 'rel', [...rel].join(' '));
      const label = attr(node, 'aria-label');
      if (label && !label.includes('opens in a new tab'))
        setAttr(node, 'aria-label', `${label} (opens in a new tab)`);
      if (
        !node.childNodes.some((child) =>
          attr(child, 'class')?.split(/\s+/).includes('viane-new-tab-label'),
        )
      ) {
        for (const child of structuredClone(indicator)) {
          child.parentNode = node;
          node.childNodes.push(child);
        }
      }
    }
  }
  for (const child of node.childNodes || []) updateLinks(child, origin, siteOrigin);
}

export const onRequest = defineMiddleware(async (context, next) => {
  const response = await next();
  if (!response.headers.get('content-type')?.includes('text/html')) return response;
  const document = parse(await response.text());
  updateLinks(document, context.url.origin, context.site?.origin);
  const headers = new Headers(response.headers);
  headers.delete('content-length');
  return new Response(serialize(document), {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
});
