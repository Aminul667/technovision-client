import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

type PolicyTableProps = {
  headers: string[];
  rows: string[][];
  className?: string;
  // Minimum width before the table starts scrolling horizontally on small screens.
  minWidthClassName?: string;
};

// Responsive table for policy pages. Emphasises the first column as a row label,
// keeps the rest muted, and scrolls horizontally on narrow screens.
const PolicyTable = ({
  headers,
  rows,
  className,
  minWidthClassName = "min-w-[40rem]",
}: PolicyTableProps) => {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-border bg-card shadow-sm",
        className
      )}
    >
      <div className="overflow-x-auto">
        <Table className={minWidthClassName}>
          <TableHeader>
            <TableRow className="bg-muted/50 hover:bg-muted">
              {headers.map((head) => (
                <TableHead
                  key={head}
                  className="h-auto py-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground"
                >
                  {head}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row, rowIndex) => (
              <TableRow key={rowIndex} className="align-top">
                {row.map((cell, cellIndex) => (
                  <TableCell
                    key={cellIndex}
                    className={cn(
                      "whitespace-normal py-3 text-sm leading-relaxed",
                      cellIndex === 0
                        ? "font-semibold text-foreground"
                        : "text-muted-foreground"
                    )}
                  >
                    {cell}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default PolicyTable;