import { HistoryEntry } from '@/hooks/useHistory';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Clock, Trash2 } from 'lucide-react';
import { useLanguage } from '@/hooks/useLanguage';

interface HistorySheetProps {
  history: HistoryEntry[];
  onRestore: (input: string) => void;
  onClear: () => void;
}

export function HistorySheet({ history, onRestore, onClear }: HistorySheetProps) {
  const { t } = useLanguage();

  const formatTime = (ts: number) => {
    const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
    const diff = (ts - Date.now()) / 1000;
    
    if (Math.abs(diff) < 60) return rtf.format(Math.round(diff), 'second');
    if (Math.abs(diff) < 3600) return rtf.format(Math.round(diff / 60), 'minute');
    if (Math.abs(diff) < 86400) return rtf.format(Math.round(diff / 3600), 'hour');
    return rtf.format(Math.round(diff / 86400), 'day');
  };

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="sm" className="h-9 px-3 gap-2 text-muted-foreground hover:text-foreground">
          <Clock size={16} />
          <span className="hidden md:inline">{t('History')}</span>
        </Button>
      </SheetTrigger>
      <SheetContent className="flex flex-col w-[300px] sm:w-[400px]">
        <SheetHeader>
          <SheetTitle>{t('History')}</SheetTitle>
        </SheetHeader>
        
        <div className="flex-1 overflow-auto py-4 -mx-6 px-6">
          {history.length === 0 ? (
            <div className="text-center text-muted-foreground mt-10">
              No transformation history yet.
            </div>
          ) : (
            <div className="space-y-4">
              {history.map(entry => (
                <div 
                  key={entry.id} 
                  className="p-3 border rounded-lg bg-card hover:border-primary/50 cursor-pointer transition-colors group"
                  onClick={() => onRestore(entry.inputCSS)}
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs text-muted-foreground font-medium">
                      {formatTime(entry.timestamp)}
                    </span>
                    <span className="text-[10px] bg-primary/10 text-primary px-1.5 py-0.5 rounded">
                      {entry.transformTime}ms
                    </span>
                  </div>
                  <pre className="text-xs font-mono text-foreground/80 overflow-hidden line-clamp-3 bg-muted/30 p-2 rounded">
                    {entry.inputPreview}
                  </pre>
                  <div className="mt-2 text-xs text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                    Click to restore &rarr;
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {history.length > 0 && (
          <div className="pt-4 border-t mt-auto">
            <Button variant="destructive" className="w-full gap-2" onClick={onClear}>
              <Trash2 className="h-4 w-4" /> Clear History
            </Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
