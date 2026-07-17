import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Code2, Copy, Check } from 'lucide-react';
import { RTLCSSOptions, defaultOptions } from '@/hooks/useOptions';
import { useLanguage } from '@/hooks/useLanguage';
import { useState } from 'react';

interface CodeSnippetDialogProps {
  options: RTLCSSOptions;
}

export function CodeSnippetDialog({ options }: CodeSnippetDialogProps) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState<string | null>(null);

  const getCustomOptions = () => {
    const custom: any = {};
    for (const [key, val] of Object.entries(options)) {
      if (val !== defaultOptions[key as keyof RTLCSSOptions]) {
        custom[key] = val;
      }
    }
    return custom;
  };

  const hasCustom = Object.keys(getCustomOptions()).length > 0;
  const optionsStr = hasCustom ? JSON.stringify(getCustomOptions(), null, 2) : '{}';
  const cliOptionsStr = hasCustom ? `'${JSON.stringify(getCustomOptions())}'` : '{}';

  const snippets = {
    nodejs: `const rtlcss = require('rtlcss');\n\nconst options = ${optionsStr};\nconst output = rtlcss.process(inputCSS, options);`,
    cli: `rtlcss input.css output.css ${hasCustom ? `--options=${cliOptionsStr}` : ''}`,
    postcss: `module.exports = {\n  plugins: [\n    require('rtlcss')(${hasCustom ? optionsStr : ''})\n  ]\n};`
  };

  const handleCopy = (key: keyof typeof snippets, text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
          <Code2 className="h-4 w-4" />
          <span className="sr-only">{t('Code')}</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Generate Code</DialogTitle>
        </DialogHeader>
        <Tabs defaultValue="nodejs" className="w-full mt-4">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="nodejs">Node.js</TabsTrigger>
            <TabsTrigger value="cli">CLI</TabsTrigger>
            <TabsTrigger value="postcss">PostCSS</TabsTrigger>
          </TabsList>
          
          {(Object.entries(snippets) as [keyof typeof snippets, string][]).map(([key, code]) => (
            <TabsContent key={key} value={key} className="relative mt-4">
              <pre className="p-4 rounded-md bg-muted font-mono text-sm overflow-x-auto border">
                <code>{code}</code>
              </pre>
              <Button 
                variant="outline" 
                size="icon" 
                className="absolute top-2 right-2 h-8 w-8 bg-background/50 backdrop-blur"
                onClick={() => handleCopy(key, code)}
              >
                {copied === key ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
              </Button>
            </TabsContent>
          ))}
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
