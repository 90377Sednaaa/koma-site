import { sitePath } from '../consts';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function safeHref(href: string): string | null {
  if (href.startsWith('/')) return sitePath(href);
  if (href.startsWith('#')) return href;
  if (/^https:\/\//i.test(href)) return href;
  return null;
}

/**
 * Renders a small, safe subset of inline Markdown: `code`, **bold**, and
 * [label](url). Input is HTML-escaped first, so raw tags never reach the page.
 */
export function inlineMarkdown(text: string): string {
  let html = escapeHtml(text);
  html = html.replace(/`([^`]+)`/g, '<code>$1</code>');
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_match, label: string, href: string) => {
    const safe = safeHref(href.trim());
    if (!safe) return label;
    const external = safe.startsWith('https://');
    const attrs = external ? ' target="_blank" rel="noopener noreferrer"' : '';
    return `<a href="${safe}"${attrs}>${label}</a>`;
  });
  return html;
}

/** Plain text version for search indexing and aria labels. */
export function stripMarkdown(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1');
}
