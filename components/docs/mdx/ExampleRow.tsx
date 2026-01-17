import { ReactNode } from 'react';

interface ExampleRowProps {
  image?: string;
  imageAlt?: string;
  label: string;
  metadata: Array<{ key: string; value: string }>;
  description?: string;
}

export default function ExampleRow({ 
  image, 
  imageAlt, 
  label, 
  metadata, 
  description 
}: ExampleRowProps) {
  return (
    <div className="my-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-start border-b border-border pb-6 last:border-b-0 last:pb-0">
      <div className="flex flex-col items-start">
        {image ? (
          <img 
            src={image} 
            alt={imageAlt || label} 
            className="w-full max-w-md rounded-lg border border-border shadow-sm mb-3"
          />
        ) : (
          <div className="w-full max-w-md h-48 bg-muted/50 rounded-lg border border-border flex items-center justify-center mb-3">
            <span className="text-muted-foreground text-sm">Image placeholder</span>
          </div>
        )}
        <h4 className="font-semibold text-foreground text-base">{label}</h4>
      </div>
      <div className="flex flex-col">
        <ul className="space-y-0 text-sm">
          {metadata.map((item, index) => (
            <li key={index} className="flex gap-2">
              <span className="font-medium text-foreground min-w-[140px]">{item.key}:</span>
              <span className="text-muted-foreground">{item.value}</span>
            </li>
          ))}
        </ul>
        {description && (
          <p className="mt-4 text-sm text-muted-foreground italic leading-relaxed">{description}</p>
        )}
      </div>
    </div>
  );
}
