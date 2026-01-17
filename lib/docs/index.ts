import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { DocMeta, DocNode, NavItem, NavTree } from './types';

const docsDirectory = path.join(process.cwd(), 'content/docs');

let docCache: DocNode[] | null = null;

function getAllDocFiles(): string[] {
  const files: string[] = [];
  
  function walkDir(dir: string, basePath: string = '') {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      const relativePath = path.join(basePath, entry.name);
      
      if (entry.isDirectory()) {
        walkDir(fullPath, relativePath);
      } else if (entry.name.endsWith('.mdx')) {
        files.push(fullPath);
      }
    }
  }
  
  if (fs.existsSync(docsDirectory)) {
    walkDir(docsDirectory);
  }
  
  return files;
}

function getSlugFromPath(filePath: string): string {
  const relative = path.relative(docsDirectory, filePath);
  return relative.replace(/\.mdx$/, '').replace(/\\/g, '/');
}

export function getAllDocs(): DocNode[] {
  if (docCache) {
    return docCache;
  }

  const files = getAllDocFiles();
  const docs: DocNode[] = [];

  for (const file of files) {
    const fileContents = fs.readFileSync(file, 'utf8');
    const { data, content } = matter(fileContents);
    
    const slug = getSlugFromPath(file);
    const doc: DocNode = {
      title: data.title || 'Untitled',
      description: data.description || '',
      section: data.section || 'Other',
      order: data.order || 999,
      slug,
      tags: Array.isArray(data.tags) ? data.tags : [],
      content,
    };
    
    docs.push(doc);
  }
  
  // Define section order: Components/UI library first, then product docs
  const sectionOrder: Record<string, number> = {
    'Introduction': 1,
    'Core': 2,
    'Clarifications': 3,
  };
  
  docs.sort((a, b) => {
    const sectionAIndex = sectionOrder[a.section] ?? 999;
    const sectionBIndex = sectionOrder[b.section] ?? 999;
    if (sectionAIndex !== sectionBIndex) {
      return sectionAIndex - sectionBIndex;
    }
    if (a.section !== b.section) {
      return a.section.localeCompare(b.section);
    }
    return a.order - b.order;
  });
  
  docCache = docs;
  return docs;
}

export function getDocBySlug(slug: string): DocNode | null {
  const docs = getAllDocs();
  return docs.find(doc => doc.slug === slug) || null;
}

export function getNavTree(): NavTree {
  const docs = getAllDocs();
  const tree: NavTree = {};
  
  // Job-based navigation structure
  // Map existing pages to new job-based categories
  // Include title overrides to avoid duplicate naming
  const pageMapping: Record<string, { category: string; order: number; titleOverride?: string }> = {
    // Getting Started - rename to avoid duplicate
    'getting-started': { category: 'Getting Started', order: 1, titleOverride: 'Guides and Usage' },
    
    // Design System - split into subcategories
    'introduction/design-system': { category: 'Design System', order: 1, titleOverride: 'Overview' },
    'introduction/typography': { category: 'Design System', order: 2 },
    'introduction/colors': { category: 'Design System', order: 3 },
    'introduction/components': { category: 'Design System', order: 4 },
    
    // PDM Ticket Guide - all pages flat, no subgroups
    'core/ticket-core-properties': { category: 'PDM Ticket Guide', order: 1 },
    'core/planning-and-intent-properties': { category: 'PDM Ticket Guide', order: 2 },
    'core/execution-and-reality-signals': { category: 'PDM Ticket Guide', order: 3 },
    'clarifications/market-applicability-vs-dependency': { category: 'PDM Ticket Guide', order: 4 },
    'clarifications/operating-system-scope': { category: 'PDM Ticket Guide', order: 5 },
    
    // Tracking & Monitoring
    'core/sprint-level-diagnostics-and-patterns': { category: 'Tracking & Monitoring', order: 1 },
  };
  
  // Category order
  const categoryOrder: Record<string, number> = {
    'Getting Started': 1,
    'Design System': 2,
    'PDM Ticket Guide': 3,
    'Tracking & Monitoring': 4,
  };
  
  // Organize docs by category (flat structure, no subgroups)
  const categoryDocs: Record<string, DocNode[]> = {};
  
  for (const doc of docs) {
    const mapping = pageMapping[doc.slug];
    if (!mapping) continue;
    
    const category = mapping.category;
    if (!categoryDocs[category]) {
      categoryDocs[category] = [];
    }
    
    categoryDocs[category].push(doc);
  }
  
  // Build tree
  const sortedCategories = Object.keys(categoryDocs).sort((a, b) => {
    const aOrder = categoryOrder[a] ?? 999;
    const bOrder = categoryOrder[b] ?? 999;
    return aOrder - bOrder;
  });
  
  for (const category of sortedCategories) {
    tree[category] = [];
    const categoryItems = categoryDocs[category];
    
    // Sort pages by order
    categoryItems.sort((a, b) => {
      const aOrder = pageMapping[a.slug]?.order ?? 999;
      const bOrder = pageMapping[b.slug]?.order ?? 999;
      return aOrder - bOrder;
    });
    
    // Add all pages directly (flat structure)
    for (const doc of categoryItems) {
      const mapping = pageMapping[doc.slug];
      tree[category].push({
        title: mapping?.titleOverride || doc.title,
        slug: doc.slug,
        order: mapping?.order ?? doc.order,
      });
    }
    
    // Sort category items by order
    tree[category].sort((a, b) => a.order - b.order);
  }
  
  return tree;
}
