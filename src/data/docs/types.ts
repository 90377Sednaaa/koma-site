export type CalloutVariant = 'info' | 'tip' | 'warning';

export type DocBlock =
  | { type: 'h2'; id: string; text: string }
  | { type: 'h3'; id: string; text: string }
  | { type: 'p'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'ordered'; items: string[] }
  | { type: 'steps'; items: string[] }
  | { type: 'callout'; variant: CalloutVariant; title: string; text?: string; items?: string[] }
  | { type: 'code'; label?: string; code: string }
  | { type: 'table'; headers: string[]; rows: string[][] }
  | {
      type: 'tabs';
      label: string;
      items: { label: string; text: string; link?: { label: string; href: string } }[];
    }
  | { type: 'badges'; items: { label: string; accent?: boolean }[] };

export interface DocPage {
  /** URL path below `/docs/`, without leading or trailing slashes. */
  slug: string;
  /** Breadcrumb / sidebar group label, e.g. `FAQ` or `Guides`. */
  group: string;
  title: string;
  description: string;
  blocks: DocBlock[];
}

export const h2 = (id: string, text: string): DocBlock => ({ type: 'h2', id, text });
export const h3 = (id: string, text: string): DocBlock => ({ type: 'h3', id, text });
export const p = (text: string): DocBlock => ({ type: 'p', text });
export const ul = (...items: string[]): DocBlock => ({ type: 'list', items });
export const ol = (...items: string[]): DocBlock => ({ type: 'ordered', items });
export const steps = (...items: string[]): DocBlock => ({ type: 'steps', items });
export const callout = (
  variant: CalloutVariant,
  title: string,
  body: string | string[],
): DocBlock =>
  Array.isArray(body)
    ? { type: 'callout', variant, title, items: body }
    : { type: 'callout', variant, title, text: body };
export const code = (value: string, label?: string): DocBlock => ({
  type: 'code',
  code: value,
  ...(label ? { label } : {}),
});
export const table = (headers: string[], rows: string[][]): DocBlock => ({
  type: 'table',
  headers,
  rows,
});
export const tabs = (
  label: string,
  items: { label: string; text: string; link?: { label: string; href: string } }[],
): DocBlock => ({ type: 'tabs', label, items });
export const badges = (...items: string[]): DocBlock => ({
  type: 'badges',
  items: items.map((label) => ({ label })),
});
