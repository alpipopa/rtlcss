import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { Puzzle, Copy, Check, Play } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import rtlcss from 'rtlcss';

interface PluginPlaygroundDialogProps {
  inputCSS: string;
}

const DEFAULT_PLUGIN = [
  '// RTLCSS Plugin Example',
  "module.exports = {",
  "  name: 'my-plugin',",
  '  priority: 100,',
  '  directives: {},',
  '  processors: [{',
  "    name: 'example',",
  '    expr: /color/i,',
  '    action: function(prop, value) {',
  '      return { prop, value };',
  '    }',
  '  }]',
  '};',
].join('\n');

export function PluginPlaygroundDialog({ inputCSS }: PluginPlaygroundDialogProps) {
  const { toast } = useToast();
  const [pluginCode, setPluginCode] = useState(DEFAULT_PLUGIN);
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const runPlugin = () => {
    setError('');
    setOutput('');
    try {
      const mod: { exports: Record<string, unknown> } = { exports: {} };
      new Function('module', 'exports', pluginCode)(mod, mod.exports);
      const plugin = mod.exports;
      const rtl = rtlcss as unknown as { process: (css: string, opts: object, plugins: unknown[]) => string };
      setOutput(rtl.process(inputCSS, {}, [plugin]));
    } catch (e) {
      setError(String(e));
    }
  };

  const copyPlugin = () => {
    navigator.clipboard.writeText(pluginCode);
    setCopied(true);
    toast({ title: 'Copied', description: 'Plugin code copied to clipboard.' });
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Dialog>
      <Tooltip>
        <TooltipTrigger asChild>
          <DialogTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
              <Puzzle className="h-4 w-4" />
              <span className="sr-only">Plugin Playground</span>
            </Button>
          </DialogTrigger>
        </TooltipTrigger>
        <TooltipContent>Plugin Playground</TooltipContent>
      </Tooltip>

      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle>Plugin Playground</DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-2 gap-4 mt-2">
          {/* Left: plugin editor */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Plugin Code</span>
              <div className="flex gap-1">
                <Button size="sm" onClick={runPlugin}>
                  <Play className="h-3 w-3 mr-1" />
                  Run Plugin
                </Button>
                <Button size="sm" variant="outline" onClick={copyPlugin}>
                  {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                </Button>
              </div>
            </div>
            <Textarea
              value={pluginCode}
              onChange={(e) => setPluginCode(e.target.value)}
              className="font-mono text-xs h-72 resize-none"
              spellCheck={false}
            />
          </div>

          {/* Right: output */}
          <div className="flex flex-col gap-2">
            <span className="text-sm font-medium">Output</span>
            {error ? (
              <pre className="p-3 rounded-md bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 font-mono text-xs h-72 overflow-auto whitespace-pre-wrap">
                {error}
              </pre>
            ) : (
              <pre className="p-3 rounded-md bg-muted border font-mono text-xs h-72 overflow-auto whitespace-pre-wrap">
                {output || '// Run the plugin to see output here'}
              </pre>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
