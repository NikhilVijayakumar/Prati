//src\common\components\LanguageComponent.tsx
import React, { useState } from 'react';
import { useLanguage } from '../localization/LanguageContext';
import { Box, Button, CircularProgress, ListSubheader, Menu, MenuItem, Typography } from '@mui/material';
import LanguageIcon from '@mui/icons-material/Language';

export interface LanguageSelectorProps {
  /**
   * Runs before the language changes, for example to load that language's texts. While it runs the selector shows
   * progress; if it rejects the language is NOT changed and a message is shown.
   */
  onBeforeChange?: (code: string) => void | Promise<void>;
  /** Text of the failure message; defaults to the language key below, then English. */
  labels?: { failed?: string };
}

/**
 * Language menu. Languages with the same `group` are listed under that heading.
 * Language key used when `labels.failed` is not given: `language.load_failed`.
 */
export const LanguageSelector: React.FC<LanguageSelectorProps> = ({ onBeforeChange, labels }) => {
  const { currentLanguage, setCurrentLanguage, availableLanguages, literal } = useLanguage();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setFailed(false);
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLanguageChange = async (langCode: string) => {
    setFailed(false);
    if (onBeforeChange) {
      setLoading(true);
      try {
        await onBeforeChange(langCode);
      } catch {
        setFailed(true);
        setLoading(false);
        return;
      }
      setLoading(false);
    }
    setCurrentLanguage(langCode);
    handleClose();
  };

  const currentLanguageLabel =
    availableLanguages.find((lang) => lang.code === currentLanguage)?.label ?? '';

  const items: React.ReactNode[] = [];
  let lastGroup: string | undefined;
  for (const lang of availableLanguages) {
    if (lang.group && lang.group !== lastGroup) {
      items.push(<ListSubheader key={`group-${lang.group}`}>{lang.group}</ListSubheader>);
    }
    lastGroup = lang.group;
    items.push(
      <MenuItem
        key={lang.code}
        selected={lang.code === currentLanguage}
        disabled={loading}
        onClick={() => void handleLanguageChange(lang.code)}
      >
        {lang.label}
      </MenuItem>,
    );
  }

  return (
    <Box>
      <Button
        id="language-button"
        aria-controls={open ? 'language-menu' : undefined}
        aria-haspopup="true"
        aria-expanded={open ? 'true' : undefined}
        aria-busy={loading || undefined}
        onClick={handleClick}
        startIcon={loading ? <CircularProgress size={16} color="inherit" aria-hidden="true" /> : <LanguageIcon />}
        color="inherit"
      >
        {currentLanguageLabel}
      </Button>
      <Menu
        id="language-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        aria-labelledby="language-button"
      >
        {items}
        {failed && (
          <Typography role="alert" variant="caption" color="error.main" sx={{ display: 'block', px: 2, py: 1 }}>
            {labels?.failed ?? literal['language.load_failed'] ?? 'The language could not be loaded.'}
          </Typography>
        )}
      </Menu>
    </Box>
  );
};
