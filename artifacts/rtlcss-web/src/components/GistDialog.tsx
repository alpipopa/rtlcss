import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Github, Copy, Check, ExternalLink } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface GistDialogProps {
  css: string;
  onImport: (css: string) => void;
}

function extractGistId(input: string): string {
  const trimmed = input.trim();
  const parts = trimmed.split('/');
  return parts[parts.length - 1] || trimmed;
}

function formatBytes(n: number): string {
  if (n < 1024) return n + ' B';
  return (n / 1024).toFixed(1) + ' KB';
}

export function GistDialog({ css, onImport }: GistDialogProps) {
  const { toast } = useToast();

  // Save tab state
  const [token, setToken] = useState('');
  const [filename, setFilename] = useState('styles.rtl.css');
  const [description, setDescription] = useState('');
  const [gistUrl, setGistUrl] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [urlCopied, setUrlCopied] = useState(false);

  // Load tab state
  const [gistInput, setGistInput] = useState('');
  const [loadedFilename, setLoadedFilename] = useState('');
  const [loadedSize, setLoadedSize] = useState(0);
  const [loadedContent, setLoadedContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const createGist = async () => {
    if (!token) {
      toast({ title: 'Token required', description: 'Please enter a GitHub token with gist scope.', variant: 'destructive' });
      return;
    }
    setIsSaving(true);
    setGistUrl('');
    try {
      const body = {
        description,
        public: false,
        files: { [filename]: { content: css } },
      };
      const res = await fetch('https://api.github.com/gists', {
        method: 'POST',
        headers: {
          Authorization: 'token ' + token,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(body),
      });
      if (!res.ok) {
        const err = await res.json() as { message?: string };
        throw new Error(err.message || 'Failed to create gist');
      }
      const data = await res.json() as { html_url: string };
      setGistUrl(data.html_url);
      toast({ title: 'Gist created!', description: 'Your secret gist has been created.' });
    } catch (e) {
      toast({ title: 'Error', description: String(e), variant: 'destructive' });
    } finally {
      setIsSaving(false);
    }
  };

  const copyGistUrl = () => {
    navigator.clipboard.writeText(gistUrl);
    setUrlCopied(true);
    setTimeout(() => setUrlCopied(false), 2000);
  };

  const loadGist = async () => {
    const id = extractGistId(gistInput);
    if (!id) {
      toast({ title: 'Input required', description: 'Enter a Gist URL or ID.', variant: 'destructive' });
      return;
    }
    setIsLoading(true);
    setLoadedContent('');
    setLoadedFilename('');
    setLoadedSize(0);
    try {
      const res = await fetch('https://api.github.com/gists/' + id);
      if (!res.ok) {
        const err = await res.json() as { message?: string };
        throw new Error(err.message || 'Failed to load gist');
      }
      const data = await res.json() as { files: Record<string, { filename: string; size: number; content: string; type: string }> };
      const cssFile = Object.values(data.files).find((f) => f.filename.endsWith('.css'));
      if (!cssFile) throw new Error('No .css file found in this gist.');
      setLoadedFilename(cssFile.filename);
      setLoadedSize(cssFile.size);
      setLoadedContent(cssFile.content);
    } catch (e) {
      toast({ title: 'Error', description: String(e), variant: 'destructive' });
    } finally {
      setIsLoading(false);
    }
  };

  const importLoaded = () => {
    if (loadedContent) {
      onImport(loadedContent);
      toast({ title: 'Imported', description: 'CSS imported from Gist.' });
    }
  };

  return (
    <Dialog>
      <Tooltip>
        <TooltipTrigger asChild>
          <DialogTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
              <Github className="h-4 w-4" />
              <span className="sr-only">GitHub Gist</span>
            </Button>
          </DialogTrigger>
        </TooltipTrigger>
        <TooltipContent>GitHub Gist</TooltipContent>
      </Tooltip>

      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>GitHub Gist</DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="save" className="mt-2">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="save">Save</TabsTrigger>
            <TabsTrigger value="load">Load</TabsTrigger>
          </TabsList>

          {/* Save Tab */}
          <TabsContent value="save" className="space-y-3 mt-4">
            <div className="space-y-1">
              <Label htmlFor="gist-token">GitHub Token</Label>
              <Input
                id="gist-token"
                type="password"
                placeholder="ghp_..."
                value={token}
                onChange={(e) => setToken(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">Token requires &apos;gist&apos; scope. Never stored.</p>
            </div>
            <div className="space-y-1">
              <Label htmlFor="gist-filename">Filename</Label>
              <Input
                id="gist-filename"
                value={filename}
                onChange={(e) => setFilename(e.target.value)}
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="gist-desc">Description</Label>
              <Input
                id="gist-desc"
                placeholder="Optional description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>
            <Button onClick={createGist} disabled={isSaving || !css} className="w-full">
              {isSaving ? 'Creating...' : 'Create Gist'}
            </Button>

            {gistUrl && (
              <div className="flex items-center gap-2 p-2 rounded-md bg-muted border text-sm">
                <a href={gistUrl} target="_blank" rel="noopener noreferrer" className="flex-1 truncate text-primary hover:underline flex items-center gap-1">
                  <ExternalLink className="h-3 w-3 flex-shrink-0" />
                  {gistUrl}
                </a>
                <Button size="icon" variant="ghost" className="h-7 w-7 flex-shrink-0" onClick={copyGistUrl}>
                  {urlCopied ? <Check className="h-3 w-3 text-green-500" /> : <Copy className="h-3 w-3" />}
                </Button>
              </div>
            )}
          </TabsContent>

          {/* Load Tab */}
          <TabsContent value="load" className="space-y-3 mt-4">
            <div className="space-y-1">
              <Label htmlFor="gist-id">Gist URL or ID</Label>
              <div className="flex gap-2">
                <Input
                  id="gist-id"
                  placeholder="https://gist.github.com/... or ID"
                  value={gistInput}
                  onChange={(e) => setGistInput(e.target.value)}
                />
                <Button onClick={loadGist} disabled={isLoading}>
                  {isLoading ? 'Loading...' : 'Load'}
                </Button>
              </div>
            </div>

            {loadedFilename && (
              <div className="p-3 rounded-md bg-muted border space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-mono">{loadedFilename}</span>
                  <span className="text-muted-foreground">{formatBytes(loadedSize)}</span>
                </div>
                <Button size="sm" onClick={importLoaded} className="w-full">
                  Import CSS
                </Button>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
