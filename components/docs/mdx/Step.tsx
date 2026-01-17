import { ReactNode } from 'react';

interface StepProps {
  title: string;
  children: ReactNode;
  stepNumber?: number;
  totalSteps?: number;
}

export default function Step({ title, children, stepNumber, totalSteps }: StepProps) {
  return (
    <li 
      className="relative pl-10 pb-8 last:pb-0 list-none not-prose" 
      style={{ listStyle: 'none', counterIncrement: 'none', paddingLeft: '2.5rem' }} 
      role="listitem"
    >
      {/* Connecting line */}
      {stepNumber && stepNumber < (totalSteps || 0) && (
        <div className="absolute left-[15px] top-8 w-0.5 h-[calc(100%-1rem)] bg-border" />
      )}
      
      {/* Step number */}
      <div className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-semibold">
        {stepNumber ? stepNumber : ''}
      </div>
      
      {/* Content */}
      <div>
        <h3 className="font-semibold text-foreground mb-2">
          {stepNumber && totalSteps ? (
            <span className="sr-only">Step {stepNumber} of {totalSteps}: </span>
          ) : stepNumber ? (
            <span className="sr-only">Step {stepNumber}: </span>
          ) : null}
          {title}
        </h3>
        <div className="text-muted-foreground text-sm leading-relaxed">{children}</div>
      </div>
    </li>
  );
}
