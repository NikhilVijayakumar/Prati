import type { FC, ReactElement } from "react";
import { Alert, Box, Chip, Table, TableBody, TableCell, TableHead, TableRow, Typography } from "@mui/material";
import { useLanguage } from "../../localization/LanguageContext";

export type FieldChange = "changed" | "added" | "removed" | "same";

export interface FieldDiffRow {
  field: string;
  before: string;
  after: string;
  change: FieldChange;
}

export interface FieldDiffLabels {
  field?: string;
  before?: string;
  after?: string;
  noDifferences?: string;
  change?: Partial<Record<Exclude<FieldChange, "same">, string>>;
}

export interface FieldDiffProps {
  /** One row per field, already compared. */
  rows: FieldDiffRow[];
  /** Also list unchanged fields (default: only fields that differ). */
  showUnchanged?: boolean;
  /** Accessible name of the table. */
  ariaLabel?: string;
  labels?: FieldDiffLabels;
}

const chipColor: Record<Exclude<FieldChange, "same">, "warning" | "success" | "error"> = { changed: "warning", added: "success", removed: "error" };

/** A before/after table of fields that differ between two versions. The kind of change is written out, not only colored. */
export const FieldDiff: FC<FieldDiffProps> = ({ rows, showUnchanged = false, ariaLabel, labels }): ReactElement => {
  const { literal } = useLanguage();
  const visible = showUnchanged ? rows : rows.filter((row) => row.change !== "same");
  if (visible.length === 0) {
    return <Alert severity="info">{labels?.noDifferences ?? literal["diff.none"] ?? "No differences."}</Alert>;
  }
  const changeText = (change: Exclude<FieldChange, "same">): string =>
    labels?.change?.[change] ?? literal[`diff.${change}`] ?? { changed: "Changed", added: "Added", removed: "Removed" }[change];
  return (
    <Table size="small" aria-label={ariaLabel}>
      <TableHead>
        <TableRow>
          <TableCell>{labels?.field ?? literal["diff.field"] ?? "Field"}</TableCell>
          <TableCell>{labels?.before ?? literal["diff.before"] ?? "Before"}</TableCell>
          <TableCell>{labels?.after ?? literal["diff.after"] ?? "After"}</TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {visible.map((row) => (
          <TableRow key={row.field} data-change={row.change}>
            <TableCell sx={{ verticalAlign: "top" }}>
              <Typography variant="body2Bold" component="span">{row.field}</Typography>
              {row.change !== "same" && (
                <Box sx={{ mt: 0.5 }}>
                  <Chip size="small" variant="outlined" color={chipColor[row.change]} label={changeText(row.change)} />
                </Box>
              )}
            </TableCell>
            <TableCell sx={{ verticalAlign: "top", whiteSpace: "pre-wrap", color: row.change === "added" ? "text.disabled" : "text.primary" }}>{row.before}</TableCell>
            <TableCell sx={{ verticalAlign: "top", whiteSpace: "pre-wrap", color: row.change === "removed" ? "text.disabled" : "text.primary" }}>{row.after}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
};
