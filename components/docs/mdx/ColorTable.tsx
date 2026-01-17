import { ReactNode } from 'react';

interface ColorTableRow {
  field: string;
  color?: string;
  type?: string;
  description?: string;
  purpose: string;
}

interface ColorTableProps {
  rows: ColorTableRow[];
  caption?: string;
}

export default function ColorTable({ rows, caption }: ColorTableProps) {
  const hasTypeColumn = rows.some(row => row.type !== undefined && row.type !== null && row.type !== '');
  const hasColorColumn = rows.some(row => row.color !== undefined && row.color !== null && row.color !== '');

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
            {hasColorColumn && (
              <th scope="col" className="text-left font-semibold py-3 px-4 text-foreground border-b border-border align-middle w-32">
                Color
              </th>
            )}
            {hasTypeColumn && (
              <th scope="col" className="text-left font-semibold py-3 px-4 text-foreground border-b border-border align-middle">
                Type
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
                {row.field}
              </th>
              {hasColorColumn && (
                <td className="py-3 px-4 align-middle">
                  {row.color ? (
                    <div className="flex items-center justify-center">
                      <div
                        className="w-12 h-12 rounded-lg border-2 border-border shadow-sm"
                        style={{ backgroundColor: row.color }}
                        aria-label={`Color swatch for ${row.field}`}
                      />
                    </div>
                  ) : (
                    '—'
                  )}
                </td>
              )}
              {hasTypeColumn && (
                <td className="py-3 px-4 align-middle">
                  {row.type || '—'}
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
