import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Code2, Copy, Check } from 'lucide-react';
import { RTLCSSOptions, defaultOptions } from '@/hooks/useOptions';
import { useLanguage } from '@/hooks/useLanguage';
import { useState, useMemo } from 'react';

interface CodeSnippetDialogProps {
  options: RTLCSSOptions;
}

function buildVSCodeSnippet(optionsStr: string): string {
  const settings = {
    'emeraldwalk.runonsave': {
      commands: [
        {
          match: '\\.css$',
          cmd: 'npx rtlcss ${file} ${fileDirname}/${fileBasenameNoExtension}.rtl.css ' + optionsStr,
        },
      ],
    },
  };
  return JSON.stringify(settings, null, 2);
}

function buildIframeCode(url: string): string {
  return '<iframe src="' + url + '" width="100%" height="600" frameborder="0" allow="clipboard-write"></iframe>';
}

function getEmbedUrl(): string {
  try {
    return window.location.origin + window.location.pathname;
  } catch {
    return '';
  }
}

export function CodeSnippetDialog({ options }: CodeSnippetDialogProps) {
  const { t } = useLanguage();
  const [copied, setCopied] = useState<string | null>(null);

  const getCustomOptions = () => {
    const custom: Record<string, unknown> = {};
    for (const [key, val] of Object.entries(options)) {
      if (val !== defaultOptions[key as keyof RTLCSSOptions]) {
        custom[key] = val;
      }
    }
    return custom;
  };

  const hasCustom = Object.keys(getCustomOptions()).length > 0;
  const optionsStr = hasCustom ? JSON.stringify(getCustomOptions(), null, 2) : '{}';
  const cliOptionsStr = hasCustom ? "'" + JSON.stringify(getCustomOptions()) + "'" : '{}';

  const vscodeSnippet = useMemo(() => buildVSCodeSnippet(cliOptionsStr), [cliOptionsStr]);
  const embedUrl = useMemo(() => getEmbedUrl(), []);
  const iframeCode = useMemo(() => buildIframeCode(embedUrl), [embedUrl]);

  const snippets = {
    nodejs: [
      "const rtlcss = require('rtlcss');",
      '',
      'const options = ' + optionsStr + ';',
      'const output = rtlcss.process(inputCSS, options);',
    ].join('\n'),
    cli: 'rtlcss input.css output.css ' + (hasCustom ? '--options=' + cliOptionsStr : ''),
    postcss: [
      'module.exports = {',
      '  plugins: [',
      '    require(' + "'rtlcss')" + (hasCustom ? '(' + optionsStr + ')' : '()'),
      '  ]',
      '};',
    ].join('\n'),
    vscode: vscodeSnippet,
    embed: iframeCode,
  };

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  const tabKeys = ['nodejs', 'cli', 'postcss', 'vscode', 'embed'] as const;
  type TabKey = typeof tabKeys[number];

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
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="nodejs">Node.js</TabsTrigger>
            <TabsTrigger value="cli">CLI</TabsTrigger>
            <TabsTrigger value="postcss">PostCSS</TabsTrigger>
            <TabsTrigger value="vscode">VSCode</TabsTrigger>
            <TabsTrigger value="embed">Embed</TabsTrigger>
          </TabsList>

          {tabKeys.map((key: TabKey) => (
            <TabsContent key={key} value={key} className="relative mt-4">
              {key === 'vscode' && (
                <p className="text-xs text-muted-foreground mb-2">
                  Add to .vscode/settings.json — requires the emeraldwalk.runonsave extension.
                </p>
              )}
              {key === 'embed' && (
                <p className="text-xs text-muted-foreground mb-2">
                  Embed this playground in any webpage using an iframe.
                </p>
              )}
              <pre className="p-4 rounded-md bg-muted font-mono text-sm overflow-x-auto border">
                <code>{snippets[key]}</code>
              </pre>
              <Button
                variant="outline"
                size="icon"
                className="absolute top-2 right-2 h-8 w-8 bg-background/50 backdrop-blur"
                onClick={() => handleCopy(key, snippets[key])}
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
