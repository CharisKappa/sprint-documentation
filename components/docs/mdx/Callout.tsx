import { ReactNode } from 'react';
import { Info, AlertTriangle, CheckCircle2, XCircle, Lightbulb } from 'lucide-react';

type BannerVariant = 'info' | 'warning' | 'success' | 'danger' | 'tip' | 'note';

interface CalloutProps {
  type?: BannerVariant;
  title?: string;
  children: ReactNode;
  className?: string;
}

const variantConfig = {
  info: {
    icon: Info,
    containerClass: 'bg-info border-info-border',
    iconClass: 'text-info-icon',
    titleClass: 'text-info-foreground',
    textClass: 'text-info-foreground/90',
  },
  warning: {
    icon: AlertTriangle,
    containerClass: 'bg-warning border-warning-border',
    iconClass: 'text-warning-icon',
    titleClass: 'text-warning-foreground',
    textClass: 'text-warning-foreground/90',
  },
  success: {
    icon: CheckCircle2,
    containerClass: 'bg-success border-success-border',
    iconClass: 'text-success-icon',
    titleClass: 'text-success-foreground',
    textClass: 'text-success-foreground/90',
  },
  danger: {
    icon: XCircle,
    containerClass: 'bg-danger border-danger-border',
    iconClass: 'text-danger-icon',
    titleClass: 'text-danger-foreground',
    textClass: 'text-danger-foreground/90',
  },
  tip: {
    icon: Lightbulb,
    containerClass: 'bg-accent border-primary/20',
    iconClass: 'text-primary',
    titleClass: 'text-accent-foreground',
    textClass: 'text-accent-foreground/90',
  },
  note: {
    icon: Info,
    containerClass: 'bg-muted border-border',
    iconClass: 'text-muted-foreground',
    titleClass: 'text-foreground',
    textClass: 'text-muted-foreground',
  },
};

export default function Callout({ type = 'note', title, children, className }: CalloutProps) {
  const config = variantConfig[type];
  const Icon = config.icon;

  return (
    <div
      className={`my-6 rounded-lg border p-4 ${config.containerClass} ${className || ''}`}
      role="note"
      aria-label={title || `${type} callout`}
    >
      <div className="flex gap-3 items-start">
        <Icon className={`h-5 w-5 flex-shrink-0 ${config.iconClass}`} style={{ marginTop: title ? '0.125rem' : '0.125rem' }} />
        <div className="flex-1 min-w-0">
          {title && (
            <p className={`font-semibold mb-1 ${config.titleClass}`}>{title}</p>
          )}
          <div className={`text-sm leading-relaxed ${config.textClass}`}>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
