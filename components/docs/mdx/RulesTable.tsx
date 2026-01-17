import { ReactNode } from 'react';

interface RulesTableRow {
  rule: string;
  do: string;
  dont: string;
}

interface RulesTableProps {
  rows: RulesTableRow[];
}

export default function RulesTable({ rows }: RulesTableProps) {
  return (
    <div className="my-6 overflow-x-auto rounded-lg border border-border">
      <table className="w-full text-sm">
        <thead className="bg-muted/50">
          <tr>
            <th scope="col" className="text-left font-semibold py-3 px-4 text-foreground border-b border-border align-middle">
              Rule
            </th>
            <th scope="col" className="text-left font-semibold py-3 px-4 text-foreground border-b border-border align-middle">
              Do
            </th>
            <th scope="col" className="text-left font-semibold py-3 px-4 text-foreground border-b border-border align-middle">
              Don't
            </th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr
              key={index}
              className="border-b border-border last:border-b-0 hover:bg-muted/30 transition-colors"
            >
              <td className="py-3 px-4 font-medium text-foreground align-middle">
                {row.rule}
              </td>
              <td className="py-3 px-4 text-foreground align-middle">
                {row.do}
              </td>
              <td className="py-3 px-4 text-muted-foreground align-middle">
                {row.dont}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
