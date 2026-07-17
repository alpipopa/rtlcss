import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Globe, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/hooks/useLanguage';

interface ImportURLDialogProps {
  onImport: (css: string) => void;
}

export function ImportURLDialog({ onImport }: ImportURLDialogProps) {
  const [url, setUrl] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();
  const { t } = useLanguage();

  const handleImport = async () => {
    if (!url) return;
    setLoading(true);
    try {
      const res = await fetch('https://corsproxy.io/?' + encodeURIComponent(url));
      if (!res.ok) throw new Error('Failed to fetch URL');
      const text = await res.text();
      onImport(text);
      toast({
        title: "Success",
        description: `Loaded CSS from URL`,
      });
      setIsOpen(false);
      setUrl('');
    } catch (err: any) {
      toast({
        variant: "destructive",
        title: "Import Failed",
        description: err.message,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
          <Globe className="h-4 w-4" />
          <span className="sr-only">{t('Import URL')}</span>
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t('Import URL')}</DialogTitle>
        </DialogHeader>
        <div className="flex gap-2 py-4">
          <Input 
            placeholder="https://example.com/style.css" 
            value={url} 
            onChange={e => setUrl(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleImport()}
          />
          <Button onClick={handleImport} disabled={loading || !url}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Import'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
