import type { MDXComponents } from 'mdx/types';
import { ReactNode } from 'react';
import { 
  Ticket, 
  User, 
  Tag as TagIcon, 
  Globe, 
  Monitor, 
  Flag, 
  ClipboardList, 
  Lightbulb,
  type LucideIcon
} from 'lucide-react';
import Callout from './Callout';
import Definition from './Definition';
import Divider from './Divider';
import Quote from './Quote';
import Steps from './Steps';
import Step from './Step';
import Kbd from './Kbd';
import DoDont from './DoDont';
import FieldTable from './FieldTable';
import Tag from './Tag';
import Accordion from './Accordion';
import ExampleCard from './ExampleCard';
import ExampleRow from './ExampleRow';
import PropertyGroupCard from './PropertyGroupCard';
import TicketModel from './TicketModel';
import RulesTable from './RulesTable';
import ColorTable from './ColorTable';

const iconMap: Record<string, LucideIcon> = {
  '🎫': Ticket,
  '👤': User,
  '🏷️': TagIcon,
  '🌍': Globe,
  '💻': Monitor,
  '🚩': Flag,
  '📋': ClipboardList,
  '💡': Lightbulb,
};

function H2({ children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  const text = typeof children === 'string' ? children : String(children);
  const emojiMatch = text.match(/^([\u{1F300}-\u{1F9FF}]+)\s*(.+)$/u);
  
  if (emojiMatch) {
    const emoji = emojiMatch[1];
    const cleanText = emojiMatch[2];
    const IconComponent = iconMap[emoji];
    
    return (
      <h2 className="flex items-center gap-3 text-2xl font-semibold tracking-tight mb-3 mt-10 pb-2 border-b border-border text-foreground" {...props}>
        {IconComponent && (
          <IconComponent className="h-8 w-8 flex-shrink-0 text-primary" strokeWidth={1.5} />
        )}
        <span>{cleanText}</span>
      </h2>
    );
  }
  
  return (
    <h2 className="text-2xl font-semibold tracking-tight mb-3 mt-10 pb-2 border-b border-border text-foreground" {...props}>
      {children}
    </h2>
  );
}

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h2: H2,
    Callout,
    Definition,
    Divider,
    Quote,
    Steps,
    Step,
    Kbd,
    DoDont,
    FieldTable,
    Tag,
    Accordion,
    ExampleCard,
    ExampleRow,
    PropertyGroupCard,
    TicketModel,
    RulesTable,
    ColorTable,
    ...components,
  };
}
