'use client';

import { ReactNode, useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface AccordionProps {
  title: string;
  summary: string;
  children: ReactNode;
  defaultOpen?: boolean;
}

export default function Accordion({ title, summary, children, defaultOpen = false }: AccordionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="my-4 border border-border rounded-lg overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-4 py-3 bg-muted/30 hover:bg-muted/50 transition-colors text-left"
        aria-expanded={isOpen}
        aria-controls={`accordion-content-${title.replace(/\s+/g, '-').toLowerCase()}`}
      >
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-foreground mb-1">{title}</h3>
          <p className="text-sm text-muted-foreground">{summary}</p>
        </div>
        <ChevronDown
          className={`h-5 w-5 flex-shrink-0 ml-4 text-muted-foreground transition-transform ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
      {isOpen && (
        <div
          id={`accordion-content-${title.replace(/\s+/g, '-').toLowerCase()}`}
          className="px-4 py-4 bg-background"
        >
          {children}
        </div>
      )}
    </div>
  );
}
