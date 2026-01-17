import { ReactNode } from 'react';

interface KbdProps {
  children: ReactNode;
  className?: string;
}

export default function Kbd({ children, className }: KbdProps) {
  return (
    <kbd className={`px-2 py-1 text-xs font-mono font-medium bg-muted border border-border rounded shadow-sm ${className || ''}`}>
      {children}
    </kbd>
  );
}
