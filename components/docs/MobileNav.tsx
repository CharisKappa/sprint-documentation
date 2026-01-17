'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NavTree } from '@/lib/docs/types';

interface MobileNavProps {
  navTree: NavTree;
  title?: string;
}

export default function MobileNav({ navTree, title }: MobileNavProps) {
  const [isOpen, setIsOpen] = useState(false);
  // Sections are expanded by default
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>(
    Object.keys(navTree).reduce((acc, section) => {
      acc[section] = true;
      return acc;
    }, {} as Record<string, boolean>)
  );
  const pathname = usePathname();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  // Close drawer on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Focus trap
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const handleTab = (e: KeyboardEvent) => {
      if (e.key !== 'Tab' || !drawerRef.current) return;

      const focusableElements = drawerRef.current.querySelectorAll(
        'a, button, [tabindex]:not([tabindex="-1"])'
      );
      const firstElement = focusableElements[0] as HTMLElement;
      const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          e.preventDefault();
          lastElement?.focus();
        }
      } else {
        if (document.activeElement === lastElement) {
          e.preventDefault();
          firstElement?.focus();
        }
      }
    };

    document.addEventListener('keydown', handleEscape);
    document.addEventListener('keydown', handleTab);

    // Focus first element when drawer opens
    const firstFocusable = drawerRef.current?.querySelector(
      'a, button, [tabindex]:not([tabindex="-1"])'
    ) as HTMLElement;
    firstFocusable?.focus();

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.removeEventListener('keydown', handleTab);
    };
  }, [isOpen]);

  const toggleSection = (section: string) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const isActive = (slug?: string) => {
    if (!slug) return false;
    const docPath = `/docs/${slug}`;
    return pathname === docPath || pathname.startsWith(`${docPath}/`);
  };

  return (
    <>
      <div className="lg:hidden sticky top-0 z-40 bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
        <h1 className="text-lg font-semibold text-gray-900">
          {title || 'Documentation'}
        </h1>
        <button
          ref={menuButtonRef}
          onClick={() => setIsOpen(true)}
          className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          aria-label="Open navigation menu"
          aria-expanded={isOpen}
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/20 z-50 lg:hidden"
            onClick={() => {
              setIsOpen(false);
              menuButtonRef.current?.focus();
            }}
            aria-hidden="true"
          />
          <div
            ref={drawerRef}
            className="fixed left-0 top-0 bottom-0 w-80 bg-white shadow-xl z-50 overflow-y-auto lg:hidden"
            role="dialog"
            aria-label="Navigation menu"
            aria-modal="true"
          >
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Navigation</h2>
              <button
                onClick={() => {
                  setIsOpen(false);
                  menuButtonRef.current?.focus();
                }}
                className="p-2 text-gray-400 hover:text-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                aria-label="Close navigation menu"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <nav className="p-4" aria-label="Documentation navigation">
              <ul className="space-y-1">
                {Object.entries(navTree).map(([section, items]) => (
                  <li key={section}>
                    <button
                      onClick={() => toggleSection(section)}
                      className="w-full flex items-center justify-between px-3 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1"
                      aria-expanded={expandedSections[section] !== false}
                      aria-controls={`mobile-section-${section}`}
                    >
                      <span>{section}</span>
                      <svg
                        className={`w-4 h-4 transition-transform ${
                          expandedSections[section] === false ? '' : 'rotate-90'
                        }`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                    <ul
                      id={`mobile-section-${section}`}
                      className={`mt-1 space-y-0.5 ${
                        expandedSections[section] === false ? 'hidden' : ''
                      }`}
                    >
                      {items.map((item) => (
                        <li key={item.slug}>
                          <Link
                            href={`/docs/${item.slug}`}
                            onClick={() => setIsOpen(false)}
                            className={`block px-3 py-2 text-sm rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 ${
                              isActive(item.slug)
                                ? 'bg-blue-50 text-blue-700 font-medium'
                                : 'text-gray-700 hover:bg-gray-50'
                            }`}
                            aria-current={isActive(item.slug) ? 'page' : undefined}
                          >
                            {item.title}
                          </Link>
                          {item.children && item.children.length > 0 && (
                            <ul className="ml-4 mt-0.5 space-y-0.5">
                              {item.children.map((child) => (
                                <li key={child.slug}>
                                  <Link
                                    href={`/docs/${child.slug}`}
                                    onClick={() => setIsOpen(false)}
                                    className={`block px-3 py-2 text-sm rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 ${
                                      isActive(child.slug)
                                        ? 'bg-blue-50 text-blue-700 font-medium'
                                        : 'text-gray-600 hover:bg-gray-50'
                                    }`}
                                    aria-current={isActive(child.slug) ? 'page' : undefined}
                                  >
                                    {child.title}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          )}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </>
      )}
    </>
  );
}
