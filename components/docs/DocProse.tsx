import { ReactNode } from 'react';

interface DocProseProps {
  children: ReactNode;
  className?: string;
}

export default function DocProse({ children, className }: DocProseProps) {
  return (
    <div className={`prose prose-gray max-w-none 
      prose-headings:font-semibold prose-headings:tracking-tight prose-headings:text-foreground
      prose-h1:text-4xl prose-h1:font-bold prose-h1:mb-4 prose-h1:mt-0 prose-h1:text-foreground
      prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-3 prose-h2:pb-2 prose-h2:border-b prose-h2:border-border prose-h2:text-foreground
      prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-2 prose-h3:text-foreground
      prose-h4:text-lg prose-h4:mt-6 prose-h4:mb-2 prose-h4:font-medium prose-h4:text-foreground
      prose-p:text-base prose-p:leading-7 prose-p:mb-4 prose-p:text-foreground
      prose-ul:mb-4 prose-ul:pl-6 prose-ul:list-disc prose-ul:space-y-2
      prose-ol:mb-4 prose-ol:pl-6 prose-ol:list-decimal prose-ol:space-y-2
      prose-li:leading-7
      prose-li-ul:mt-2 prose-li-ul:mb-0
      prose-li-ol:mt-2 prose-li-ol:mb-0
      prose-code:not-prose-pre-code:bg-muted prose-code:not-prose-pre-code:text-sm prose-code:not-prose-pre-code:font-mono prose-code:not-prose-pre-code:px-1.5 prose-code:not-prose-pre-code:py-0.5 prose-code:not-prose-pre-code:rounded prose-code:not-prose-pre-code:border prose-code:not-prose-pre-code:border-border
      prose-pre:bg-code prose-pre:text-code-foreground prose-pre:p-4 prose-pre:rounded-lg prose-pre:text-sm prose-pre:leading-relaxed prose-pre:overflow-x-auto prose-pre:border prose-pre:border-code-border prose-pre:my-6
      prose-pre-code:bg-transparent prose-pre-code:border-0 prose-pre-code:p-0 prose-pre-code:text-code-foreground
      prose-blockquote:border-l-4 prose-blockquote:border-primary/40 prose-blockquote:pl-4 prose-blockquote:py-1 prose-blockquote:my-4 prose-blockquote:italic prose-blockquote:text-muted-foreground
      prose-a:text-primary prose-a:font-medium prose-a:underline prose-a:underline-offset-4 prose-a:hover:text-primary/80 prose-a:transition-colors
      prose-strong:font-semibold prose-strong:text-foreground
      prose-hr:my-8 prose-hr:border-border
      prose-img:rounded-lg prose-img:my-6 prose-img:shadow-sm
      prose-table:w-full prose-table:my-0 prose-table:text-sm
      prose-thead:border-b prose-thead:border-border
      prose-th:text-left prose-th:font-semibold prose-th:py-3 prose-th:px-4 prose-th:text-foreground
      prose-td:py-3 prose-td:px-4 prose-td:border-b prose-td:border-border
      prose-tbody-tr-last-child-td:border-b-0
      prose-tbody-tr:hover:bg-muted/50 ${className || ''}`}>
      {children}
    </div>
  );
}
