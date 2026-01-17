import { ReactNode } from 'react';

interface QuoteProps {
  author?: string;
  source?: string;
  children: ReactNode;
}

export default function Quote({ author, source, children }: QuoteProps) {
  const hasAttribution = author || source;

  return (
    <figure className="my-8 pl-6 border-l-[3px] border-gray-300">
      <blockquote className="text-gray-700 italic leading-relaxed text-[17px]">
        {children}
      </blockquote>
      {hasAttribution && (
        <figcaption className="mt-4 text-sm text-gray-500">
          {author && <cite className="font-medium not-italic">{author}</cite>}
          {author && source && <span className="mx-1.5">—</span>}
          {source && <cite className="not-italic">{source}</cite>}
        </figcaption>
      )}
    </figure>
  );
}
