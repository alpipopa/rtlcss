import { useMemo, useState } from 'react';
import { Code2, Copy, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import type { RTLCSSOptions } from '@/hooks/useOptions';

interface EmbedDialogProps {
  css: string;
  options: RTLCSSOptions;
}

function buildEmbedUrl(css: string, options: RTLCSSOptions): string {
  const shareData = JSON.stringify({ css, options });
  const hash = btoa(encodeURIComponent(shareData));
  return window.location.origin + window.location.pathname + '#share=' + hash;
}

function buildIframeCode(embedUrl: string): string {
  return (
    '<iframe src="' +
    embedUrl +
    '" width="100%" height="600" frameborder="0" title="RTLCSS Playground"></iframe>'
  );
}

export function EmbedDialog({ css, options }: EmbedDialogProps) {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  const embedUrl = useMemo(() => buildEmbedUrl(css, options), [css, options]);
  const iframeCode = useMemo(() => buildIframeCode(embedUrl), [embedUrl]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(iframeCode);
      setCopied(true);
      toast({ title: 'Copied!', description: 'Embed code copied to clipboard.' });
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast({ title: 'Error', description: 'Failed to copy to clipboard.', variant: 'destructive' });
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className="gap-1.5">
          <Code2 className="h-4 w-4" />
          Embed
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Embed Playground</DialogTitle>
        </DialogHeader>

        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <p className="text-sm text-muted-foreground">
              Copy the iframe code below to embed this playground on any webpage.
            </p>
            <div className="relative">
              <pre className="bg-muted rounded-md p-4 text-xs font-mono overflow-x-auto whitespace-pre-wrap break-all">
                {iframeCode}
              </pre>
              <Button
                size="sm"
                variant="secondary"
                className="absolute top-2 right-2 h-7 gap-1"
                onClick={handleCopy}
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </Button>
            </div>
          </div>

          <div className="rounded-md border border-amber-200 bg-amber-50 dark:border-amber-800 dark:bg-amber-950/30 p-3">
            <p className="text-xs text-amber-800 dark:text-amber-200">
              Note: The embed URL contains your full CSS and options.
              URL length may be limited by some browsers or platforms.
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
