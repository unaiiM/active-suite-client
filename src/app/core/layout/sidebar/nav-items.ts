export interface NavItem {
  readonly label: string;
  readonly path: string;
  /** SVG in public/icons/. */
  readonly icon: string;
  /** Draws a divider above the item to set it apart from the rest. */
  readonly separated?: boolean;
}

/** Primary navigation, in sidebar order. */
export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Dashboard', path: 'dashboard', icon: 'icons/dashboard.svg' },
  { label: 'Intelligence', path: 'intelligence', icon: 'icons/intelligence.svg' },
  { label: 'Nodes', path: 'nodes', icon: 'icons/nodes.svg' },
  { label: 'Credentials', path: 'credentials', icon: 'icons/credentials.svg' },
  { label: 'Vulnerabilities', path: 'vulnerabilities', icon: 'icons/vulnerabilities.svg' },
  { label: 'Paths', path: 'paths', icon: 'icons/paths.svg' },
  { label: 'Files', path: 'files', icon: 'icons/files.svg' },
  { label: 'Settings', path: 'settings', icon: 'icons/settings.svg', separated: true },
];
