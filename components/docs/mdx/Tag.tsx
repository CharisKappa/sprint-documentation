import { ReactNode } from 'react';

interface TagProps {
  children: ReactNode;
}

export default function Tag({ children }: TagProps) {
  return (
    <span 
      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-muted/50 text-muted-foreground border border-border/50 cursor-default"
      role="text"
      aria-label={`Metadata: ${children}`}
    >
      {children}
    </span>
  );
}
