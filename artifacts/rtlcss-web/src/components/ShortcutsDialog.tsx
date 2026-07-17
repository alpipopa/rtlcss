import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Keyboard } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';
import { useState } from 'react';

export function ShortcutsDialog() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const isMac = navigator.platform.includes('Mac');
  const mod = isMac ? '⌘' : 'Ctrl';

  const shortcuts = [
    { key: `${mod} + Shift + C`, desc: 'Copy Output CSS' },
    { key: `${mod} + Shift + D`, desc: 'Toggle Diff View' },
    { key: `${mod} + Shift + F`, desc: 'Format Input CSS' },
    { key: `${mod} + Shift + S`, desc: 'Copy Share URL' },
    { key: `${mod} + /`, desc: 'Open Shortcuts' },
  ];

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className="h-9 px-3 gap-2 text-muted-foreground hover:text-foreground">
          <Keyboard size={16} />
          <span className="hidden md:inline">{t('Shortcuts')}</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{t('Shortcuts')}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 pt-4">
          {shortcuts.map(s => (
            <div key={s.key} className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">{s.desc}</span>
              <kbd className="px-2 py-1 bg-muted rounded border text-xs font-mono font-medium shadow-sm">
                {s.key}
              </kbd>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
