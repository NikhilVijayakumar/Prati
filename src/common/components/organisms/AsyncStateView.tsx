import type { ReactElement, ReactNode } from "react";
import { Alert, AlertTitle, Box, Button, Typography } from "@mui/material";
import { useLanguage } from "../../localization/LanguageContext";
import { spacing } from "../../../theme/tokens/spacing";
import { EmptyState } from "../atoms/EmptyState";
import { LoadingState } from "../atoms/LoadingState";

export type ViewStatus = "idle" | "loading" | "error" | "ready";

export interface ViewError {
  /** A short machine code (for example `not_configured`); selects an entry of `errorKinds`. */
  code?: string;
  message: string;
}

/**
 * The plain shape this component reads. Any state source can produce it with one mapping; the component
 * does not import or depend on a state library.
 */
export interface ViewState<T> {
  status: ViewStatus;
  data?: T | null;
  error?: ViewError | null;
}

export interface ErrorKind {
  severity?: "warning" | "error";
  title: string;
  help?: string;
  actionLabel?: string;
  onAction?: () => void;
}

export interface AsyncStateViewProps<T> {
  state: ViewState<T>;
  /** Rendered with the data once it is ready and not empty. */
  children: (data: T) => ReactNode;
  /** True when ready data should show the empty state. Null or undefined data is always empty. */
  isEmpty?: (data: T) => boolean;
  /** Extra text under the empty state. */
  emptyText?: string;
  /** While reloading, keep showing the previous data instead of the loading state. */
  keepDataOnReload?: boolean;
  /** Title of the generic error. */
  errorTitle?: string;
  /** Per-code error presentation, for example a warning with an action button for `not_configured`. */
  errorKinds?: Record<string, ErrorKind>;
}

/** Loading, error and empty states in one place, so every screen handles them the same way. */
export const AsyncStateView = <T,>({
  state,
  children,
  isEmpty,
  emptyText,
  keepDataOnReload = false,
  errorTitle,
  errorKinds,
}: AsyncStateViewProps<T>): ReactElement => {
  const { literal } = useLanguage();
  const { status, data, error } = state;

  if (status === "idle" || (status === "loading" && !(keepDataOnReload && data != null))) {
    return <LoadingState />;
  }

  if (status === "error") {
    const kind = error?.code ? errorKinds?.[error.code] : undefined;
    return (
      <Box sx={{ maxWidth: 640, display: "flex", flexDirection: "column", gap: spacing.md }}>
        <Alert severity={kind?.severity ?? "error"} role="alert">
          <AlertTitle>{kind?.title ?? errorTitle ?? literal["state.failed"] ?? "Something went wrong"}</AlertTitle>
          {kind?.help ?? error?.message}
        </Alert>
        {kind?.onAction && kind.actionLabel && (
          <Box>
            <Button variant="contained" onClick={kind.onAction}>
              {kind.actionLabel}
            </Button>
          </Box>
        )}
      </Box>
    );
  }

  if (data == null || (isEmpty && isEmpty(data))) {
    return (
      <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
        <EmptyState />
        {emptyText && (
          <Typography variant="body2" color="text.secondary">
            {emptyText}
          </Typography>
        )}
      </Box>
    );
  }

  return <>{children(data)}</>;
};
