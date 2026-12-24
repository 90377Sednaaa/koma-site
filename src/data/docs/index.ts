import type { DocBlock, DocPage } from './types';
import { CORE_GUIDE_PAGES } from './guides-core';
import { READER_GUIDE_PAGES } from './guides-reader';
import { TROUBLE_PAGES } from './guides-trouble';
import { FAQ_A_PAGES } from './faq-a';
import { FAQ_B_PAGES } from './faq-b';

export const DOC_PAGES: DocPage[] = [
  ...FAQ_A_PAGES,
  ...FAQ_B_PAGES,
  ...CORE_GUIDE_PAGES,
  ...READER_GUIDE_PAGES,
  ...TROUBLE_PAGES,
];

export interface DocTocItem {
  id: string;
  text: string;
  level: number;
}

export function tocFromBlocks(blocks: DocBlock[]): DocTocItem[] {
  const items: DocTocItem[] = [];
  for (const block of blocks) {
    if (block.type === 'h2') items.push({ id: block.id, text: block.text, level: 2 });
    else if (block.type === 'h3') items.push({ id: block.id, text: block.text, level: 3 });
  }
  return items;
}

export function findDocByPath(path: string): DocPage | undefined {
  return DOC_PAGES.find((page) => `/docs/${page.slug}/` === path);
}
