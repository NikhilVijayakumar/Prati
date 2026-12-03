import type { ReactElement } from "react";
import { MenuItem, TextField, type AlertColor } from "@mui/material";
import { useLanguage } from "../../localization/LanguageContext";
import { ConfirmDialog } from "../molecules/ConfirmDialog";
import { FormDialog } from "../molecules/FormDialog";
import { Notification } from "../molecules/Notification";
import type { Column } from "./DataTable";
import { EntityListView, type EntityListViewLabels } from "./EntityListView";

export type FieldType = "text" | "email" | "number" | "multiline" | "select";

export interface FieldDef {
  name: string;
  label: string;
  type?: FieldType;
  required?: boolean;
  helperText?: string;
  /** Choices for `select`. */
  options?: Array<{ value: string; label: string }>;
}

export interface CrudSnack {
  open: boolean;
  message: string;
  severity?: AlertColor;
}

export interface EntityCrudLabels extends EntityListViewLabels {
  addTitle?: string;
  editTitle?: string;
  deleteTitle?: string;
  /** Message of the delete confirmation; may be a function of the row. */
  deleteMessage?: string;
  save?: string;
  cancel?: string;
}

export interface EntityCrudScreenProps<T> {
  title: string;
  subtitle?: string;
  columns: Column<T>[];
  rows: T[];
  keyField: keyof T;
  loading?: boolean;
  searchFields?: Array<keyof T>;
  rowLabel?: (row: T) => string;
  emptyText?: string;

  /** Form: the fields, their current text values and their validation messages. */
  fields: FieldDef[];
  values: Record<string, string>;
  errors?: Record<string, string>;
  onFieldChange: (name: string, value: string) => void;
  dialogOpen: boolean;
  /** True when the open dialog edits an existing row (changes the dialog title). */
  editing?: boolean;
  saving?: boolean;
  saveError?: string;
  onAdd: () => void;
  onEdit: (row: T) => void;
  onSave: () => void;
  onCancelDialog: () => void;

  /** Delete: the row waiting for confirmation, or null/undefined when no confirmation is open. */
  deleteTarget?: T | null;
  deleting?: boolean;
  onDelete: (row: T) => void;
  onConfirmDelete: () => void;
  onCancelDelete: () => void;

  snack: CrudSnack;
  onCloseSnack: () => void;
  labels?: EntityCrudLabels;
}

/**
 * A full list-create-edit-delete screen as a pure view: a searchable table, an add/edit form dialog, a delete
 * confirmation and a feedback toast. All state and persistence stay with the caller, so any state source works.
 */
export const EntityCrudScreen = <T extends Record<string, unknown>>({
  title,
  subtitle,
  columns,
  rows,
  keyField,
  loading,
  searchFields,
  rowLabel,
  emptyText,
  fields,
  values,
  errors,
  onFieldChange,
  dialogOpen,
  editing = false,
  saving = false,
  saveError,
  onAdd,
  onEdit,
  onSave,
  onCancelDialog,
  deleteTarget,
  deleting = false,
  onDelete,
  onConfirmDelete,
  onCancelDelete,
  snack,
  onCloseSnack,
  labels,
}: EntityCrudScreenProps<T>): ReactElement => {
  const { literal } = useLanguage();
  return (
    <>
      <EntityListView<T>
        title={title}
        subtitle={subtitle}
        columns={columns}
        rows={rows}
        keyField={keyField}
        loading={loading}
        searchFields={searchFields}
        rowLabel={rowLabel}
        emptyText={emptyText}
        onAdd={onAdd}
        onEdit={onEdit}
        onDelete={onDelete}
        labels={labels}
      />
      <FormDialog
        open={dialogOpen}
        title={editing ? (labels?.editTitle ?? literal["crud.edit_title"] ?? "Edit") : (labels?.addTitle ?? literal["crud.add_title"] ?? "Add")}
        submitLabel={labels?.save}
        cancelLabel={labels?.cancel}
        busy={saving}
        error={saveError}
        onSubmit={onSave}
        onCancel={onCancelDialog}
      >
        {fields.map((field) => (
          <TextField
            key={field.name}
            name={field.name}
            label={field.label}
            size="small"
            fullWidth
            required={field.required}
            select={field.type === "select"}
            multiline={field.type === "multiline"}
            minRows={field.type === "multiline" ? 3 : undefined}
            type={field.type === "email" || field.type === "number" ? field.type : "text"}
            value={values[field.name] ?? ""}
            onChange={(event) => onFieldChange(field.name, event.target.value)}
            error={Boolean(errors?.[field.name])}
            helperText={errors?.[field.name] || field.helperText}
          >
            {field.type === "select"
              ? field.options?.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))
              : undefined}
          </TextField>
        ))}
      </FormDialog>
      <ConfirmDialog
        open={deleteTarget != null}
        title={labels?.deleteTitle ?? literal["crud.delete_title"] ?? "Delete record"}
        message={labels?.deleteMessage ?? literal["crud.delete_message"] ?? "This action cannot be undone."}
        confirmLabel={labels?.delete}
        cancelLabel={labels?.cancel}
        destructive
        busy={deleting}
        onConfirm={onConfirmDelete}
        onCancel={onCancelDelete}
      />
      <Notification open={snack.open} message={snack.message} severity={snack.severity ?? "info"} onClose={onCloseSnack} />
    </>
  );
};
