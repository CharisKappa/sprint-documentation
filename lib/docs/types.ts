export interface DocMeta {
  title: string;
  description: string;
  section: string;
  order: number;
  slug: string;
  tags?: string[];
}

export interface DocNode extends DocMeta {
  content: string;
}

export interface NavItem {
  title: string;
  slug?: string; // Optional for non-clickable headers
  order: number;
  children?: NavItem[];
  isHeader?: boolean; // True for domain/subgroup headers (non-clickable)
}

export interface NavTree {
  [section: string]: NavItem[];
}
