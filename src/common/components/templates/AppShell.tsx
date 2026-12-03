import { useState, type FC, type ReactElement, type ReactNode } from "react";
import {
  AppBar,
  Badge,
  Box,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  ListSubheader,
  Toolbar,
  Tooltip,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import MenuIcon from "@mui/icons-material/Menu";
import { useLanguage } from "../../localization/LanguageContext";
import { radius, spacing } from "../../../theme/tokens/spacing";

export interface ShellNavItem {
  id: string;
  label: string;
  icon?: ReactNode;
  /** A count shown on the icon (for example pending items). Zero or undefined shows nothing. */
  badge?: number;
  /** Small second line under the label. */
  secondaryLabel?: string;
  disabled?: boolean;
  /** Hide the item (for example when the user's role may not see it). */
  hidden?: boolean;
}

export interface ShellNavSection {
  id: string;
  /** Heading of the group; omit for an unlabeled group. */
  label?: string;
  hidden?: boolean;
  items: ShellNavItem[];
}

export interface ShellUser {
  name: string;
  role?: string;
}

export interface AppShellLabels {
  navigation?: string;
  collapse?: string;
  expand?: string;
  openMenu?: string;
  skipToContent?: string;
}

export interface AppShellProps {
  /** App name or logo shown in the top bar. */
  brand: ReactNode;
  sections: ShellNavSection[];
  activeId?: string;
  onNavigate: (id: string) => void;
  /** Right side of the top bar: sync buttons, language, theme toggle. */
  headerActions?: ReactNode;
  user?: ShellUser;
  /** Controlled sidebar collapse (icons only). Omit both for an uncontrolled sidebar. */
  collapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  defaultCollapsed?: boolean;
  children: ReactNode;
  labels?: AppShellLabels;
  expandedWidth?: number;
  collapsedWidth?: number;
  appBarHeight?: number;
}

/**
 * The frame of an app: top bar, a navigation sidebar and the content area. From the medium breakpoint up the sidebar is
 * permanent and can collapse to icons; below it, the sidebar opens from a menu button and closes after navigation.
 * It is router-agnostic: it reports the chosen item id and the app navigates.
 */
export const AppShell: FC<AppShellProps> = ({
  brand,
  sections,
  activeId,
  onNavigate,
  headerActions,
  user,
  collapsed: collapsedProp,
  onCollapsedChange,
  defaultCollapsed = false,
  children,
  labels,
  expandedWidth = 260,
  collapsedWidth = 64,
  appBarHeight = 56,
}): ReactElement => {
  const theme = useTheme();
  const { literal } = useLanguage();
  const desktop = useMediaQuery(theme.breakpoints.up("md"), { noSsr: true });
  const [ownCollapsed, setOwnCollapsed] = useState(defaultCollapsed);
  const [mobileOpen, setMobileOpen] = useState(false);
  const collapsed = desktop && (collapsedProp ?? ownCollapsed);
  const width = collapsed ? collapsedWidth : expandedWidth;

  const navLabel = labels?.navigation ?? literal["shell.navigation"] ?? "Main navigation";
  const toggle = (): void => {
    const next = !(collapsedProp ?? ownCollapsed);
    if (collapsedProp === undefined) setOwnCollapsed(next);
    onCollapsedChange?.(next);
  };
  const choose = (id: string): void => {
    onNavigate(id);
    setMobileOpen(false);
  };

  const nav = (
    <Box component="nav" aria-label={navLabel} sx={{ overflowY: "auto", overflowX: "hidden", pt: spacing.xs }}>
      {user && !collapsed && (
        <>
          <Box sx={{ px: spacing.lg, py: spacing.md }}>
            <Typography variant="body2Bold" component="p" sx={{ m: 0 }}>
              {user.name}
            </Typography>
            {user.role && (
              <Typography variant="caption" color="text.secondary" sx={{ textTransform: "capitalize" }}>
                {user.role}
              </Typography>
            )}
          </Box>
          <Divider />
        </>
      )}
      {sections
        .filter((section) => !section.hidden)
        .map((section) => {
          const items = section.items.filter((item) => !item.hidden);
          if (items.length === 0) return null;
          return (
            <List
              key={section.id}
              dense
              sx={{ px: spacing.xs }}
              subheader={
                section.label && !collapsed ? (
                  <ListSubheader disableSticky sx={{ bgcolor: "transparent", lineHeight: 2.5 }}>
                    {section.label}
                  </ListSubheader>
                ) : undefined
              }
            >
              {items.map((item) => {
                const active = item.id === activeId;
                const icon = item.icon && (
                  <Badge badgeContent={item.badge && item.badge > 0 ? item.badge : undefined} color="error" max={99}>
                    {item.icon}
                  </Badge>
                );
                const button = (
                  <ListItemButton
                    selected={active}
                    disabled={item.disabled}
                    aria-current={active ? "page" : undefined}
                    aria-label={collapsed ? item.label : undefined}
                    onClick={() => choose(item.id)}
                    sx={{
                      borderRadius: radius.sm,
                      minHeight: 40,
                      justifyContent: collapsed ? "center" : "initial",
                      px: collapsed ? 0 : spacing.md,
                    }}
                  >
                    {icon && (
                      <ListItemIcon
                        sx={{ minWidth: 0, mr: collapsed ? 0 : spacing.md, justifyContent: "center", color: active ? "primary.main" : "text.secondary" }}
                      >
                        {icon}
                      </ListItemIcon>
                    )}
                    {!collapsed && (
                      <ListItemText
                        primary={item.label}
                        secondary={item.secondaryLabel}
                        slotProps={{ primary: { variant: active ? "body2Bold" : "body2Medium" } }}
                      />
                    )}
                  </ListItemButton>
                );
                return (
                  <ListItem key={item.id} disablePadding sx={{ mb: spacing.internal }}>
                    {collapsed ? (
                      <Tooltip title={item.label} placement="right">
                        <Box sx={{ width: "100%" }}>{button}</Box>
                      </Tooltip>
                    ) : (
                      button
                    )}
                  </ListItem>
                );
              })}
            </List>
          );
        })}
    </Box>
  );

  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      <Box
        component="a"
        href="#main-content"
        sx={{
          position: "absolute",
          left: spacing.md,
          top: -100,
          zIndex: theme.zIndex.tooltip,
          bgcolor: "background.paper",
          color: "text.primary",
          px: spacing.md,
          py: spacing.xs,
          borderRadius: radius.sm,
          "&:focus": { top: spacing.md },
        }}
      >
        {labels?.skipToContent ?? literal["shell.skip_to_content"] ?? "Skip to content"}
      </Box>

      <AppBar position="fixed" sx={{ zIndex: theme.zIndex.drawer + 1, height: appBarHeight }}>
        <Toolbar variant="dense" sx={{ minHeight: appBarHeight, px: spacing.md, gap: spacing.xs }}>
          {desktop ? (
            <IconButton
              edge="start"
              color="inherit"
              onClick={toggle}
              aria-label={collapsed ? (labels?.expand ?? literal["shell.expand"] ?? "Expand sidebar") : (labels?.collapse ?? literal["shell.collapse"] ?? "Collapse sidebar")}
              aria-expanded={!collapsed}
            >
              {collapsed ? <ChevronRightIcon /> : <ChevronLeftIcon />}
            </IconButton>
          ) : (
            <IconButton
              edge="start"
              color="inherit"
              onClick={() => setMobileOpen(true)}
              aria-label={labels?.openMenu ?? literal["shell.open_menu"] ?? "Open menu"}
            >
              <MenuIcon />
            </IconButton>
          )}
          <Box sx={{ flexGrow: 1, display: "flex", alignItems: "center" }}>
            {typeof brand === "string" ? (
              <Typography variant="h6" component="span" sx={{ textTransform: "none", letterSpacing: "0.02em" }}>
                {brand}
              </Typography>
            ) : (
              brand
            )}
          </Box>
          {headerActions}
        </Toolbar>
      </AppBar>

      {desktop ? (
        <Drawer
          variant="permanent"
          sx={{
            width,
            flexShrink: 0,
            "& .MuiDrawer-paper": {
              width,
              boxSizing: "border-box",
              top: appBarHeight,
              height: `calc(100% - ${appBarHeight}px)`,
              overflowX: "hidden",
              transition: theme.transitions.create("width", { duration: theme.transitions.duration.standard }),
            },
          }}
        >
          {nav}
        </Drawer>
      ) : (
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          ModalProps={{ keepMounted: false }}
          sx={{ "& .MuiDrawer-paper": { width: expandedWidth, boxSizing: "border-box" } }}
        >
          <Toolbar variant="dense" sx={{ minHeight: appBarHeight }} />
          {nav}
        </Drawer>
      )}

      <Box
        component="main"
        id="main-content"
        tabIndex={-1}
        sx={{
          flexGrow: 1,
          minWidth: 0,
          bgcolor: "background.default",
          pt: `${appBarHeight}px`,
          minHeight: "100vh",
          outline: "none",
        }}
      >
        {children}
      </Box>
    </Box>
  );
};
