import { CheckCircle2, XCircle } from 'lucide-react';

interface DoDontProps {
  doTitle?: string;
  dontTitle?: string;
  doItems: string[];
  dontItems: string[];
}

export default function DoDont({
  doTitle = 'Do',
  dontTitle = "Don't",
  doItems,
  dontItems,
}: DoDontProps) {
  const doHeadingId = 'do-heading';
  const dontHeadingId = 'dont-heading';

  return (
    <section className="my-10 space-y-8" aria-label="Do and Don't guidelines">
      <div className="border-l-[3px] border-success-border pl-5" aria-labelledby={doHeadingId}>
        <h3 id={doHeadingId} className="flex items-center gap-2 font-semibold text-success-foreground mb-4 text-lg">
          <CheckCircle2 className="h-5 w-5 text-success-icon" strokeWidth={1.5} />
          {doTitle}
        </h3>
        <ul className="space-y-2 text-foreground list-none pl-0">
          {doItems.map((item, index) => (
            <li key={index} className="flex gap-3">
              <span className="text-success-icon flex-shrink-0 mt-0.5 text-base" aria-hidden="true">•</span>
              <span className="flex-1 text-[15px] leading-snug">{item}</span>
            </li>
          ))}
        </ul>
      </div>
      
      <div className="border-l-[3px] border-danger-border pl-5" aria-labelledby={dontHeadingId}>
        <h3 id={dontHeadingId} className="flex items-center gap-2 font-semibold text-danger-foreground mb-4 text-lg">
          <XCircle className="h-5 w-5 text-danger-icon" strokeWidth={1.5} />
          {dontTitle}
        </h3>
        <ul className="space-y-2 text-foreground list-none pl-0">
          {dontItems.map((item, index) => (
            <li key={index} className="flex gap-3">
              <span className="text-danger-icon flex-shrink-0 mt-0.5 text-base" aria-hidden="true">•</span>
              <span className="flex-1 text-[15px] leading-snug">{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
