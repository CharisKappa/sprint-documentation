interface ColorSwatchProps {
  color: string;
  name?: string;
  className?: string;
}

export default function ColorSwatch({ color, name, className }: ColorSwatchProps) {
  return (
    <div className={`flex items-center gap-3 ${className || ''}`}>
      <div
        className="w-12 h-12 rounded-lg border-2 border-border shadow-sm flex-shrink-0"
        style={{ backgroundColor: color }}
        aria-label={name ? `Color swatch for ${name}` : 'Color swatch'}
      />
      <div className="flex flex-col">
        {name && <span className="text-sm font-medium text-foreground">{name}</span>}
        <span className="text-xs text-muted-foreground font-mono">{color}</span>
      </div>
    </div>
  );
}
