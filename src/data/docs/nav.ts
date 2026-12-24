export interface SidebarLink {
  label: string;
  /** Root-relative path ending in `/`, such as `/docs/faq/general/`. */
  href: string;
}

export interface SidebarItem {
  label: string;
  href?: string;
  /** Child links for collapsible items with a `›` chevron. */
  children?: SidebarLink[];
}

export interface SidebarGroup {
  title: string | null;
  collapsibleHeading?: boolean;
  links?: SidebarLink[];
  items?: SidebarItem[];
}

export const SIDEBAR_GROUPS: SidebarGroup[] = [
  {
    title: null,
    links: [
      { label: 'Download', href: '/download/' },
      { label: 'Changelogs', href: '/changelogs/' },
      { label: 'Contribute', href: '/docs/contribute/' },
    ],
  },
  {
    title: 'Frequently Asked Questions',
    collapsibleHeading: true,
    items: [
      { label: 'General', href: '/docs/faq/general/' },
      { label: 'Library', href: '/docs/faq/library/' },
      {
        label: 'Updates',
        children: [
          { label: 'Smart updates', href: '/docs/faq/updates/smart/' },
          { label: 'Upcoming', href: '/docs/faq/updates/upcoming/' },
        ],
      },
      {
        label: 'Browse',
        children: [
          { label: 'Extensions', href: '/docs/faq/browse/extensions/' },
          { label: 'Local source', href: '/docs/faq/browse/local-source/' },
        ],
      },
      { label: 'Downloads', href: '/docs/faq/downloads/' },
      { label: 'Reader', href: '/docs/faq/reader/' },
      { label: 'Settings', href: '/docs/faq/settings/' },
      { label: 'Storage', href: '/docs/faq/storage/' },
    ],
  },
  {
    title: 'Guides',
    collapsibleHeading: true,
    items: [
      { label: 'Getting started', href: '/docs/guides/getting-started/' },
      {
        label: 'Troubleshooting',
        children: [
          { label: 'Common issues', href: '/docs/guides/troubleshooting/common-issues/' },
          { label: 'Diagnosis', href: '/docs/guides/troubleshooting/diagnosis/' },
        ],
      },
      { label: 'Source migration', href: '/docs/guides/source-migration/' },
      { label: 'Backups', href: '/docs/guides/backups/' },
      { label: 'Tracking', href: '/docs/guides/tracking/' },
      { label: 'Categories', href: '/docs/guides/categories/' },
      { label: 'Local source', href: '/docs/guides/local-source/' },
      { label: 'Reader settings', href: '/docs/guides/reader-settings/' },
      { label: 'Koma Unfold', href: '/docs/guides/unfold/' },
      { label: 'Privacy & security', href: '/docs/guides/privacy-security/' },
    ],
  },
];

function normalizePath(path: string): string {
  return path.endsWith('/') ? path : `${path}/`;
}

export function isSidebarLinkActive(linkHref: string, currentPath: string): boolean {
  return normalizePath(linkHref) === normalizePath(currentPath);
}

export function isSidebarItemActive(item: SidebarItem, currentPath: string): boolean {
  if (item.href && isSidebarLinkActive(item.href, currentPath)) return true;
  return Boolean(item.children?.some((child) => isSidebarLinkActive(child.href, currentPath)));
}

/** Ordered sequence used for previous / next pagination across docs pages. */
export const DOCS_SEQUENCE: { label: string; href: string }[] = (() => {
  const result: { label: string; href: string }[] = [];
  const faqGroup = SIDEBAR_GROUPS[1];
  const guidesGroup = SIDEBAR_GROUPS[2];
  for (const group of [faqGroup, guidesGroup]) {
    for (const item of group.items ?? []) {
      if (item.href) result.push({ label: item.label, href: item.href });
      for (const child of item.children ?? []) {
        result.push({ label: child.label, href: child.href });
      }
    }
  }
  result.push({ label: 'Contribute', href: '/docs/contribute/' });
  return result;
})();

export function findGroupLabel(path: string): string {
  if (path.startsWith('/docs/faq/')) return 'Frequently Asked Questions';
  if (path.startsWith('/docs/guides/')) return 'Guides';
  return 'Documentation';
}
