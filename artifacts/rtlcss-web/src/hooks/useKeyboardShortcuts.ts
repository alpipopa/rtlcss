import { useEffect } from 'react';

interface ShortcutsConfig {
  onCopyOutput?: () => void;
  onToggleDiff?: () => void;
  onFormat?: () => void;
  onCopyShare?: () => void;
  onOpenDialog?: () => void;
}

export function useKeyboardShortcuts(config: ShortcutsConfig) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const isMac = navigator.platform.includes('Mac');
      const cmdOrCtrl = isMac ? e.metaKey : e.ctrlKey;

      if (cmdOrCtrl && e.shiftKey) {
        if (e.key.toLowerCase() === 'c' && config.onCopyOutput) {
          e.preventDefault();
          config.onCopyOutput();
        }
        if (e.key.toLowerCase() === 'd' && config.onToggleDiff) {
          e.preventDefault();
          config.onToggleDiff();
        }
        if (e.key.toLowerCase() === 'f' && config.onFormat) {
          e.preventDefault();
          config.onFormat();
        }
        if (e.key.toLowerCase() === 's' && config.onCopyShare) {
          e.preventDefault();
          config.onCopyShare();
        }
      }

      if (cmdOrCtrl && e.key === '/' && config.onOpenDialog) {
        e.preventDefault();
        config.onOpenDialog();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [config]);
}
