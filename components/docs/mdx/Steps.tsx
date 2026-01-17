import { Children, cloneElement, isValidElement, ReactNode } from 'react';

interface StepsProps {
  children: ReactNode;
}

export default function Steps({ children }: StepsProps) {
  const totalSteps = Children.count(children);
  
  return (
    <ol 
      className="my-6 space-y-0 list-none pl-0 not-prose" 
      style={{ listStyle: 'none', counterReset: 'none', paddingLeft: 0 }} 
      role="list"
    >
      {Children.map(children, (child, index) => {
        if (isValidElement(child)) {
          return cloneElement(child, { 
            stepNumber: index + 1, 
            totalSteps: totalSteps 
          } as any);
        }
        return child;
      })}
    </ol>
  );
}
