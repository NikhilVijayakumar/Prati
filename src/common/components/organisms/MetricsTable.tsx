import type { FC, KeyboardEvent, ReactElement, ReactNode } from "react";
import { Box, Table, TableBody, TableCell, TableFooter, TableHead, TableRow, Typography } from "@mui/material";
import { useLanguage } from "../../localization/LanguageContext";

export interface MetricsColumn {
  id: string;
  label: string;
  /** Right-aligned with tabular figures, for numbers. */
  numeric?: boolean;
}

export interface MetricsRow {
  id: string;
  /** Cell content by column id. */
  cells: Record<string, ReactNode>;
  /** A child row under a group row: its first cell is indented. */
  indent?: boolean;
}

export interface MetricsTableProps {
  columns: MetricsColumn[];
  rows: MetricsRow[];
  /** Accessible name and visible-to-assistive-technology caption of the table. */
  ariaLabel: string;
  /** A last row (for example totals), by column id. */
  totals?: Record<string, ReactNode>;
  /** Makes rows selectable by click or Enter/Space. */
  onRowSelect?: (id: string) => void;
  selectedId?: string;
  emptyText?: string;
}

/**
 * A table of figures: numeric columns right-aligned with tabular digits, optional indented child rows, a totals row and
 * keyboard-selectable rows. It is also the accessible form of a chart: draw the chart hidden from assistive technology and
 * give this table the same data.
 */
export const MetricsTable: FC<MetricsTableProps> = ({ columns, rows, ariaLabel, totals, onRowSelect, selectedId, emptyText }): ReactElement => {
  const { literal } = useLanguage();
  const numberStyle = { fontVariantNumeric: "tabular-nums" } as const;
  const keyHandler = (id: string) => (event: KeyboardEvent): void => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onRowSelect?.(id);
    }
  };
  return (
    <Box sx={{ overflowX: "auto" }}>
      <Table size="small" aria-label={ariaLabel}>
        <TableHead>
          <TableRow>
            {columns.map((column) => (
              <TableCell key={column.id} align={column.numeric ? "right" : "left"}>
                {column.label}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.length === 0 && (
            <TableRow>
              <TableCell colSpan={columns.length}>
                <Typography variant="body2" color="text.secondary">
                  {emptyText ?? literal["table.empty"] ?? "Nothing to show."}
                </Typography>
              </TableCell>
            </TableRow>
          )}
          {rows.map((row) => {
            const selectable = Boolean(onRowSelect);
            return (
              <TableRow
                key={row.id}
                hover={selectable}
                selected={selectedId === row.id}
                aria-selected={selectable ? selectedId === row.id : undefined}
                tabIndex={selectable ? 0 : undefined}
                onClick={selectable ? () => onRowSelect?.(row.id) : undefined}
                onKeyDown={selectable ? keyHandler(row.id) : undefined}
                sx={selectable ? { cursor: "pointer" } : undefined}
              >
                {columns.map((column, index) => (
                  <TableCell
                    key={column.id}
                    align={column.numeric ? "right" : "left"}
                    sx={{ ...(column.numeric ? numberStyle : {}), ...(index === 0 && row.indent ? { pl: 4, color: "text.secondary" } : {}), overflowWrap: "anywhere" }}
                  >
                    {row.cells[column.id]}
                  </TableCell>
                ))}
              </TableRow>
            );
          })}
        </TableBody>
        {totals && (
          <TableFooter>
            <TableRow>
              {columns.map((column) => (
                <TableCell key={column.id} align={column.numeric ? "right" : "left"} sx={{ fontWeight: 600, ...(column.numeric ? numberStyle : {}) }}>
                  {totals[column.id]}
                </TableCell>
              ))}
            </TableRow>
          </TableFooter>
        )}
      </Table>
    </Box>
  );
};
