import { useState, useEffect } from 'react';
import { Panel, PanelGroup, PanelResizeHandle } from 'react-resizable-panels';
import { EditorPane } from '@/components/EditorPane';
import { useRTLCSS } from '@/hooks/useRTLCSS';
import { useOptions } from '@/hooks/useOptions';
import { examples } from '@/lib/examples';
import { Button } from '@/components/ui/button';
import { saveAs } from 'file-saver';
import { 
  Copy, 
  Download, 
  ArrowLeftRight, 
  Trash2, 
  CheckCircle2,
  ChevronDown
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useToast } from '@/hooks/use-toast';
import { useLocation } from 'wouter';

export default function Playground() {
  const [input, setInput] = useState('');
  const { options } = useOptions();
  const { output, error, stats } = useRTLCSS(input, options);
  const { toast } = useToast();
  const [location] = useLocation();

  // Load example from URL or set default on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const exampleId = params.get('example');
    
    if (exampleId) {
      const example = examples.find(e => e.id === exampleId);
      if (example) setInput(example.code);
    } else if (!input) {
      setInput(examples[0].code);
    }
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(output);
      toast({
        title: "Copied to clipboard",
        description: "The RTL CSS output has been copied.",
        duration: 3000,
      });
    } catch (err) {
      toast({
        variant: "destructive",
        title: "Failed to copy",
        description: "Please select the text and copy manually.",
      });
    }
  };

  const handleDownload = () => {
    if (!output) return;
    const blob = new Blob([output], { type: 'text/css;charset=utf-8' });
    saveAs(blob, 'output-rtl.css');
    toast({
      title: "Downloaded",
      description: "output-rtl.css saved to your device.",
      duration: 3000,
    });
  };

  const handleSwap = () => {
    setInput(output);
  };

  const handleClear = () => {
    setInput('');
  };

  const loadExample = (code: string) => {
    setInput(code);
    // Remove query param without reload
    window.history.replaceState({}, '', window.location.pathname);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-3.5rem)] bg-background w-full">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 h-12 border-b border-border bg-muted/10 shrink-0">
        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="h-8 gap-1 bg-card">
                Examples <ChevronDown className="h-3 w-3 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-[200px]">
              {examples.map((ex) => (
                <DropdownMenuItem key={ex.id} onClick={() => loadExample(ex.code)}>
                  {ex.name}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" className="h-8 gap-2 text-muted-foreground hover:text-foreground" onClick={handleClear}>
            <Trash2 className="h-4 w-4" />
            <span className="hidden sm:inline">Clear</span>
          </Button>
          <div className="w-px h-4 bg-border mx-1" />
          <Button variant="ghost" size="sm" className="h-8 gap-2 text-muted-foreground hover:text-foreground" onClick={handleSwap}>
            <ArrowLeftRight className="h-4 w-4" />
            <span className="hidden sm:inline">Swap</span>
          </Button>
          <div className="w-px h-4 bg-border mx-1" />
          <Button variant="outline" size="sm" className="h-8 gap-2 bg-card" onClick={handleCopy} disabled={!output || !!error}>
            <Copy className="h-4 w-4" />
            <span className="hidden sm:inline">Copy Output</span>
          </Button>
          <Button variant="default" size="sm" className="h-8 gap-2" onClick={handleDownload} disabled={!output || !!error}>
            <Download className="h-4 w-4" />
            <span className="hidden sm:inline">Download</span>
          </Button>
        </div>
      </div>

      {/* Editor Split Pane */}
      <div className="flex-1 p-4 overflow-hidden">
        <PanelGroup direction="horizontal" className="h-full rounded-lg overflow-hidden border border-border shadow-sm">
          <Panel defaultSize={50} minSize={20}>
            <EditorPane
              label="LTR Input"
              value={input}
              onChange={setInput}
              placeholder="/* Paste your LTR CSS here or load an example */"
              className="rounded-none border-0 border-r"
            />
          </Panel>
          
          <PanelResizeHandle className="w-2 bg-muted hover:bg-primary/20 hover:w-2 transition-colors cursor-col-resize flex items-center justify-center group relative z-10">
            <div className="w-0.5 h-8 bg-border group-hover:bg-primary rounded-full transition-colors" />
          </PanelResizeHandle>
          
          <Panel defaultSize={50} minSize={20}>
            <EditorPane
              label="RTL Output"
              value={output}
              readOnly
              error={error}
              className="rounded-none border-0"
            />
          </Panel>
        </PanelGroup>
      </div>

      {/* Status Bar */}
      <div className="h-8 border-t border-border bg-muted/30 px-4 flex items-center justify-between text-xs text-muted-foreground font-mono shrink-0">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
            RTLCSS v4.3.0
          </span>
          {error ? (
            <span className="text-destructive font-medium">Error: Invalid CSS</span>
          ) : (
            <span className="text-foreground/70">Ready</span>
          )}
        </div>
        
        <div className="flex items-center gap-4">
          <span>Input: {input.split('\n').length} lines / {input.length} chars</span>
          <span>Output: {output.split('\n').length} lines / {output.length} chars</span>
          <span className="bg-primary/10 text-primary px-2 py-0.5 rounded-sm font-medium">
            {stats.transformTime}ms
          </span>
        </div>
      </div>
    </div>
  );
}
