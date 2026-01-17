import { ReactNode } from 'react';

interface ExampleCardProps {
  title: string;
  fields: string[];
  whyCorrect: string;
}

export default function ExampleCard({ title, fields, whyCorrect }: ExampleCardProps) {
  return (
    <div className="my-4 p-4 border border-border rounded-lg bg-muted/20">
      <h4 className="font-semibold text-foreground mb-3">{title}</h4>
      <ul className="space-y-1.5 mb-3 text-sm">
        {fields.map((field, index) => (
          <li key={index} className="flex gap-2">
            <span className="text-muted-foreground">•</span>
            <span className="text-foreground">{field}</span>
          </li>
        ))}
      </ul>
      <p className="text-sm text-muted-foreground italic">{whyCorrect}</p>
    </div>
  );
}
