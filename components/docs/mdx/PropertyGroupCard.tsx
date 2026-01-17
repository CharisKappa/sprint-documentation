'use client';

import { ReactNode, useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface PropertyGroupCardProps {
  title: string;
  whatItAnswers: string;
  whyItMatters: string;
  children: ReactNode;
  defaultOpen?: boolean;
}

export default function PropertyGroupCard({ 
  title, 
  whatItAnswers, 
  whyItMatters, 
  children, 
  defaultOpen = false 
}: PropertyGroupCardProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="my-4 border border-border rounded-lg overflow-hidden bg-card">
      <div className="p-5">
        <h3 className="font-semibold text-foreground mb-2 text-lg">{title}</h3>
        <div className="space-y-2 mb-4">
          <div>
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">What it answers</span>
            <p className="text-sm text-foreground mt-1">{whatItAnswers}</p>
          </div>
          <div>
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">Why it matters</span>
            <p className="text-sm text-muted-foreground mt-1">{whyItMatters}</p>
          </div>
        </div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors"
          aria-expanded={isOpen}
        >
          <span>{isOpen ? 'Hide' : 'Show'} field details</span>
          <ChevronDown
            className={`h-4 w-4 transition-transform ${
              isOpen ? 'rotate-180' : ''
            }`}
          />
        </button>
      </div>
      {isOpen && (
        <div className="border-t border-border bg-muted/20 p-5">
          {children}
        </div>
      )}
    </div>
  );
}
