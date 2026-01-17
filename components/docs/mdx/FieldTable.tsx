import { ReactNode } from 'react';
import { CheckCircle2, Circle, AlertCircle } from 'lucide-react';

interface FieldTableRow {
  field: string;
  type?: string;
  required?: string;
  description?: string;
  purpose: string;
  notes?: string;
}

interface FieldTableProps {
  rows: FieldTableRow[];
  caption?: string;
}

export default function FieldTable({ rows, caption }: FieldTableProps) {
  const hasTypeColumn = rows.some(row => row.type !== undefined && row.type !== null && row.type !== '');
  const hasRequiredColumn = rows.some(row => row.required !== undefined && row.required !== null && row.required !== '');

  return (
    <div className="my-0 overflow-x-auto rounded-lg border border-border">
      <table className="w-full text-sm">
        {caption && (
          <caption className="sr-only">
            {caption}
          </caption>
        )}
        <thead className="bg-muted/50">
          <tr>
            <th scope="col" className="text-left font-semibold py-3 px-4 text-foreground border-b border-border align-middle">
              Field
            </th>
            {hasTypeColumn && (
              <th scope="col" className="text-left font-semibold py-3 px-4 text-foreground border-b border-border align-middle">
                Type
              </th>
            )}
            {hasRequiredColumn && (
              <th scope="col" className="text-left font-semibold py-3 px-4 text-foreground border-b border-border align-middle">
                Required
              </th>
            )}
            {rows.some(row => row.description !== undefined && row.description !== null && row.description !== '') && (
              <th scope="col" className="text-left font-semibold py-3 px-4 text-foreground border-b border-border align-middle">
                Description
              </th>
            )}
            <th scope="col" className="text-left font-semibold py-3 px-4 text-foreground border-b border-border align-middle">
              Purpose
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => {
            const hasDescriptionColumn = rows.some(r => r.description !== undefined && r.description !== null && r.description !== '');
            return (
            <tr
              key={index}
              className="border-b border-border last:border-b-0 hover:bg-muted/30 transition-colors"
            >
              <th scope="row" className="text-left font-semibold py-3 px-4 text-foreground align-middle">
                <div>
                  {row.field}
                  {row.notes && (
                    <div className="text-xs text-muted-foreground font-normal mt-1">{row.notes}</div>
                  )}
                </div>
              </th>
              {hasTypeColumn && (
                <td className="py-3 px-4 align-middle">
                  {row.type || '—'}
                </td>
              )}
              {hasRequiredColumn && (
                <td className="py-3 px-4 align-middle">
                  {row.required ? (
                    (() => {
                      const requiredLower = row.required.toLowerCase();
                      if (requiredLower === 'yes') {
                        return (
                          <span className="inline-flex items-center gap-1.5" aria-label="Required field">
                            <CheckCircle2 className="h-4 w-4 text-success-foreground flex-shrink-0" aria-hidden="true" />
                            <span className="text-xs font-medium text-foreground">Required</span>
                          </span>
                        );
                      } else if (requiredLower === 'conditional') {
                        return (
                          <span className="inline-flex items-center gap-1.5" aria-label="Conditional field">
                            <AlertCircle className="h-4 w-4 text-warning-foreground flex-shrink-0" aria-hidden="true" />
                            <span className="text-xs font-medium text-foreground">Conditional</span>
                          </span>
                        );
                      } else if (requiredLower === 'no') {
                        return (
                          <span className="inline-flex items-center gap-1.5" aria-label="Optional field">
                            <Circle className="h-4 w-4 text-muted-foreground flex-shrink-0" aria-hidden="true" />
                            <span className="text-xs font-medium text-muted-foreground">Optional</span>
                          </span>
                        );
                      }
                      return row.required;
                    })()
                  ) : (
                    '—'
                  )}
                </td>
              )}
              {hasDescriptionColumn && (
                <td className="py-3 px-4 align-middle">
                  {row.description || '—'}
                </td>
              )}
              <td className="py-3 px-4 align-middle">
                <div className="max-w-md">{row.purpose}</div>
              </td>
            </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
