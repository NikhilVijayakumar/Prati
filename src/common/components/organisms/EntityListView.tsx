import { useMemo, useState, type ReactElement } from "react";
import { Box, IconButton, InputAdornment, LinearProgress, Stack, TextField, Typography } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import SearchIcon from "@mui/icons-material/Search";
import { useLanguage } from "../../localization/LanguageContext";
import { spacing } from "../../../theme/tokens/spacing";
import { EmptyState } from "../atoms/EmptyState";
import { PageHeader } from "../templates/PageHeader";
import { DataTable, type Column } from "./DataTable";

export interface EntityListViewLabels {
  add?: string;
  edit?: string;
  delete?: string;
  actions?: string;
  searchPlaceholder?: string;
  table?: string;
  loading?: string;
}

export interface EntityListViewProps<T> {
  title: string;
  subtitle?: string;
  columns: Column<T>[];
  rows: T[];
  keyField: keyof T;
  loading?: boolean;
  /** Fields matched by the search box (case-insensitive substring). Without it there is no search box. */
  searchFields?: Array<keyof T>;
  onAdd?: () => void;
  onEdit?: (row: T) => void;
  onDelete?: (row: T) => void;
  /** Names a row for the Edit and Delete buttons' accessible names ("Edit Sales"). */
  rowLabel?: (row: T) => string;
  /** Text under the empty state when there are no rows. */
  emptyText?: string;
  labels?: EntityListViewLabels;
}

/** A titled, searchable table with Add, Edit and Delete callbacks. It holds only the search text; the data and actions are yours. */
export const EntityListView = <T extends Record<string, unknown>>({
  title,
  subtitle,
  columns,
  rows,
  keyField,
  loading = false,
  searchFields,
  onAdd,
  onEdit,
  onDelete,
  rowLabel,
  emptyText,
  labels,
}: EntityListViewProps<T>): ReactElement => {
  const { literal } = useLanguage();
  const [query, setQuery] = useState("");
  const editLabel = labels?.edit ?? literal["action.edit"] ?? "Edit";
  const deleteLabel = labels?.delete ?? literal["action.delete"] ?? "Delete";

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q || !searchFields?.length) return rows;
    return rows.filter((row) => searchFields.some((field) => String(row[field] ?? "").toLowerCase().includes(q)));
  }, [rows, query, searchFields]);

  const tableColumns = useMemo<Column<T>[]>(() => {
    if (!onEdit && !onDelete) return columns;
    const actions: Column<T> = {
      id: "__actions",
      label: labels?.actions ?? literal["table.actions"] ?? "Actions",
      align: "right",
      render: (row) => (
        <Stack direction="row" spacing={0.5} justifyContent="flex-end">
          {onEdit && (
            <IconButton size="small" aria-label={`${editLabel} ${rowLabel?.(row) ?? ""}`.trim()} onClick={() => onEdit(row)}>
              <EditIcon fontSize="small" />
            </IconButton>
          )}
          {onDelete && (
            <IconButton size="small" aria-label={`${deleteLabel} ${rowLabel?.(row) ?? ""}`.trim()} onClick={() => onDelete(row)}>
              <DeleteIcon fontSize="small" />
            </IconButton>
          )}
        </Stack>
      ),
    };
    return [...columns, actions];
  }, [columns, onEdit, onDelete, labels?.actions, literal, editLabel, deleteLabel, rowLabel]);

  return (
    <Box>
      <PageHeader
        title={title}
        subtitle={subtitle}
        primaryAction={onAdd ? { label: labels?.add ?? literal["action.add"] ?? "Add", onClick: onAdd, variant: "contained" } : undefined}
      />
      {searchFields?.length ? (
        <TextField
          size="small"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={labels?.searchPlaceholder ?? literal["search.placeholder"] ?? "Search"}
          sx={{ mb: spacing.md, minWidth: 280 }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon fontSize="small" aria-hidden="true" />
                </InputAdornment>
              ),
            },
            htmlInput: { "aria-label": labels?.searchPlaceholder ?? literal["search.placeholder"] ?? "Search" },
          }}
        />
      ) : null}
      {loading && <LinearProgress aria-label={labels?.loading ?? literal.loading_message ?? "Loading"} sx={{ mb: spacing.xs }} />}
      <DataTable columns={tableColumns} data={visible} keyField={keyField} aria-label={labels?.table ?? title} />
      {!loading && visible.length === 0 && (
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <EmptyState />
          {emptyText && (
            <Typography variant="body2" color="text.secondary">
              {emptyText}
            </Typography>
          )}
        </Box>
      )}
    </Box>
  );
};
