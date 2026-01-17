import { ReactNode } from 'react';

interface DefinitionProps {
  term: string;
  children: ReactNode;
}

export default function Definition({ term, children }: DefinitionProps) {
  return (
    <dl className="my-10 p-7 bg-gray-50/80 border border-gray-200/80 rounded-xl shadow-sm">
      <dt className="font-semibold text-gray-900 mb-3.5 text-lg leading-tight">{term}</dt>
      <dd className="text-gray-700 leading-relaxed ml-0 text-[16px]">{children}</dd>
    </dl>
  );
}
