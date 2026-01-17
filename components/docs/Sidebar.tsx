'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NavTree, NavItem } from '@/lib/docs/types';
import { ChevronRight, Book, BookOpen, Layers, FileText } from 'lucide-react';
import React from 'react';

interface SidebarProps {
  navTree: NavTree;
}

export default function Sidebar({ navTree }: SidebarProps) {
  const pathname = usePathname();
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>(
    Object.keys(navTree).reduce((acc, section) => {
      acc[section] = true;
      return acc;
    }, {} as Record<string, boolean>)
  );

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const isActive = (slug: string) => {
    if (!slug) return false;
    const docPath = `/docs/${slug}`;
    return pathname === docPath || pathname.startsWith(`${docPath}/`);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Getting Started':
        return BookOpen;
      case 'Design System':
        return FileText;
      case 'PDM Ticket Guide':
        return Layers;
      case 'Tracking & Monitoring':
        return Book;
      default:
        return Book;
    }
  };

  const getSubgroupIcon = (subgroup: string): React.ComponentType<{ className?: string }> | null => {
    // No icons for subgroups in job-based navigation
    return null;
  };

  const renderNavItem = (item: NavItem, level: number = 0, parentDomain?: string) => {
    const isHeader = item.isHeader || !item.slug;
    
    if (isHeader) {
      // Non-clickable subgroup header (only Design System should appear)
      const Icon = parentDomain ? getSubgroupIcon(item.title) : null;
      return (
        <div key={item.title} className="mt-6 first:mt-0">
          <div
            className="flex items-center gap-2 px-3 py-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground/70"
            role="text"
            aria-label={`${item.title} subgroup`}
          >
            {Icon && <Icon className="h-3.5 w-3.5" />}
            <span>{item.title}</span>
          </div>
          {item.children && item.children.length > 0 && (
            <div className="ml-3 mt-2 space-y-1 border-l border-border/30 pl-3">
              {item.children.map((child) => renderNavItem(child, level + 1, parentDomain))}
            </div>
          )}
        </div>
      );
    }
    
    // Clickable page link
    const active = isActive(item.slug!);
    return (
      <Link
        key={item.slug}
        href={`/docs/${item.slug}`}
        className={`block px-3 py-2.5 text-sm rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-1 ${
          active
            ? 'bg-accent text-accent-foreground font-medium'
            : 'text-sidebar-foreground hover:bg-accent hover:text-accent-foreground'
        }`}
        aria-current={active ? 'page' : undefined}
      >
        {item.title}
      </Link>
    );
  };

  return (
    <nav className="space-y-1" aria-label="Documentation navigation">
      {Object.entries(navTree).map(([category, items], index) => {
        const CategoryIcon = getCategoryIcon(category);
        const isExpanded = expandedSections[category] !== false;
        
        return (
          <div key={category} className={index === 0 ? "mt-2" : "mb-2"}>
            <button
              onClick={() => toggleSection(category)}
              className="w-full h-11 flex items-center justify-between px-3 text-sm font-semibold text-foreground hover:bg-accent hover:text-accent-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-1 rounded-lg"
              aria-expanded={isExpanded}
              aria-controls={`category-${category}`}
            >
              <div className="flex items-center gap-2">
                <CategoryIcon className="h-4 w-4 flex-shrink-0" />
                <span className="leading-none">{category}</span>
              </div>
              <ChevronRight
                className={`h-4 w-4 flex-shrink-0 transition-transform text-muted-foreground ${
                  isExpanded ? 'rotate-90' : ''
                }`}
              />
            </button>
            {isExpanded && (
              <div
                id={`category-${category}`}
                className="ml-2 mt-2 space-y-1 border-l border-border/50 pl-3"
              >
                {items.map((item) => renderNavItem(item, 1, category))}
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );
}
