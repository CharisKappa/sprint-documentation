'use client';

import { ReactNode, useState } from 'react';
import SkipLink from './SkipLink';
import Sidebar from './Sidebar';
import MobileNav from './MobileNav';
import { NavTree } from '@/lib/docs/types';
import { Menu, X, Search, Book } from 'lucide-react';
import Link from 'next/link';

interface DocLayoutProps {
  children: ReactNode;
  navTree: NavTree;
  currentTitle?: string;
}

export default function DocLayout({ children, navTree, currentTitle }: DocLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <SkipLink />
      
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
        <div className="flex h-14 items-center px-4 lg:px-6">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden p-2 -ml-2 rounded-md hover:bg-muted transition-colors"
            aria-label="Toggle sidebar"
          >
            {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
          
          <div className="flex-1 flex items-center gap-4 ml-2 lg:ml-0">
            <Link href="/docs" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <Book className="h-5 w-5 text-primary" />
              <span className="font-semibold text-lg text-foreground">Documentation</span>
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-md bg-muted text-muted-foreground text-sm">
              <Search className="h-4 w-4" />
              <span>Search...</span>
              <kbd className="hidden md:inline-block px-1.5 py-0.5 text-xs bg-background rounded border border-border">
                ⌘K
              </kbd>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar - Desktop */}
        <aside className="hidden lg:block w-64 flex-shrink-0 border-r border-border">
          <div className="sticky top-14 h-[calc(100vh-3.5rem)] overflow-y-auto py-6 px-4 scrollbar-thin">
            <Sidebar navTree={navTree} />
          </div>
        </aside>

        {/* Sidebar - Mobile */}
        {sidebarOpen && (
          <>
            <div
              className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm lg:hidden"
              onClick={() => setSidebarOpen(false)}
            />
            <aside className="fixed inset-y-0 left-0 z-50 w-72 border-r border-border bg-background lg:hidden">
              <div className="h-full overflow-y-auto py-6 px-4 pt-20 scrollbar-thin">
                <Sidebar navTree={navTree} />
              </div>
            </aside>
          </>
        )}

        {/* Main content */}
        <main id="content" className="flex-1 min-w-0">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
            {children}
          </div>
        </main>

        {/* Table of Contents - Desktop */}
        <aside className="hidden xl:block w-56 flex-shrink-0">
          <div className="sticky top-14 h-[calc(100vh-3.5rem)] overflow-y-auto py-6 px-4 scrollbar-thin">
            <p className="text-sm font-medium text-foreground mb-4">On this page</p>
            <nav className="space-y-2 text-sm">
              {/* TOC will be generated dynamically or statically */}
              <a href="#introduction" className="block text-muted-foreground hover:text-foreground transition-colors">
                Introduction
              </a>
            </nav>
          </div>
        </aside>
      </div>
    </div>
  );
}
