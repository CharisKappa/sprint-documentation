import { ReactNode } from 'react';

interface TicketModelProps {
  children?: ReactNode;
}

export default function TicketModel({ children }: TicketModelProps) {
  return (
    <div className="my-8 space-y-3">
      <div className="p-5 border-2 border-primary/20 rounded-lg bg-primary/5">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-3 h-3 rounded-full bg-primary"></div>
          <h3 className="font-semibold text-foreground text-base">Identity</h3>
        </div>
        <p className="text-sm text-muted-foreground ml-5">Who owns it, what it's called, when it's worked on</p>
      </div>
      
      <div className="p-5 border-2 border-primary/20 rounded-lg bg-primary/5 ml-4">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-3 h-3 rounded-full bg-primary"></div>
          <h3 className="font-semibold text-foreground text-base">Classification & Scope</h3>
        </div>
        <p className="text-sm text-muted-foreground ml-5">What type of work, which area, which markets, which platforms</p>
      </div>
      
      <div className="p-5 border-2 border-primary/20 rounded-lg bg-primary/5 ml-8">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-3 h-3 rounded-full bg-primary"></div>
          <h3 className="font-semibold text-foreground text-base">Structural Context Flags</h3>
        </div>
        <p className="text-sm text-muted-foreground ml-5">Special handling requirements: regulatory sensitivity, cross-team dependencies</p>
      </div>
    </div>
  );
}
