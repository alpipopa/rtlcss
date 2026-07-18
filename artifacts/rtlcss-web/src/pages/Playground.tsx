import { useState, useEffect, useRef } from 'react';
import { Panel, PanelGroup, PanelResizeHandle } from 'react-resizable-panels';
import { EditorPane } from '@/components/EditorPane';
import { useRTLCSS } from '@/hooks/useRTLCSS';
import { useOptions } from '@/hooks/useOptions';
import { examples } from '@/lib/examples';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { saveAs } from 'file-saver';
import { 
  Copy, Download, ArrowLeftRight, Trash2, CheckCircle2, ChevronDown, 
  Share2, GitCompare, Upload, Wand2, Minimize2, Palette
} from 'lucide-react';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
  DropdownMenuSeparator, DropdownMenuLabel, DropdownMenuRadioGroup, DropdownMenuRadioItem
} from '@/components/ui/dropdown-menu';
import { useToast } from '@/hooks/use-toast';
import { useLocation } from 'wouter';
import { useShareURL } from '@/hooks/useShareURL';
import { useLanguage } from '@/hooks/useLanguage';
import { DiffViewer } from '@/components/DiffViewer';
import { VisualPreview } from '@/components/VisualPreview';
import { ImportURLDialog } from '@/components/ImportURLDialog';
import { CodeSnippetDialog } from '@/components/CodeSnippetDialog';
import { StatsPanel } from '@/components/StatsPanel';
import { useHistory } from '@/hooks/useHistory';
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts';
import { useEditorTheme, EditorTheme } from '@/hooks/useEditorTheme';
import { css as beautifyCSS } from 'js-beautify';
import { minify } from 'csso';
import { LanguageSelector, compileToCSS } from '@/components/LanguageSelector';
import { BatchConvertDialog } from '@/components/BatchConvertDialog';
import { PluginPlaygroundDialog } from '@/components/PluginPlaygroundDialog';
import { GistDialog } from '@/components/GistDialog';
import { EmbedDialog } from '@/components/EmbedDialog';
import { TwitterShareButton } from '@/components/TwitterShareButton';

export default function Playground() {
  const [input, setInput] = useState('');
  const [language, setLanguage] = useState<'css' | 'scss'>('css');
  const compiledInput = compileToCSS(input, language);
  const { options } = useOptions();
  const { output, error, stats, isProcessing } = useRTLCSS(compiledInput, options);
  const { toast } = useToast();
  const [location] = useLocation();
  const { t } = useLanguage();
  const { generateShareURL } = useShareURL(input, options);
  const { addHistory } = useHistory();
  const { editorTheme, setEditorTheme, themes } = useEditorTheme();
  
  // Feature states
  const [showDiff, setShowDiff] = useState(false);
  const [activeTab, setActiveTab] = useState<'editor' | 'preview'>('editor');
  const [isMinified, setIsMinified] = useState(false);
  const [minifiedOutput, setMinifiedOutput] = useState('');
  const [minifiedStats, setMinifiedStats] = useState({ before: 0, after: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [showInlineDiff, setShowInlineDiff] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Initialize or handle share hash
  useEffect(() => {
    const handleInitialState = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#share=')) {
        try {
          const decoded = decodeURIComponent(hash.replace('#share=', ''));
          const json = JSON.parse(atob(decoded));
          if (json.css) setInput(json.css);
          window.location.hash = '';
          return;
        } catch (e) {
          console.error("Invalid share link");
        }
      }

      const params = new URLSearchParams(window.location.search);
      const exampleId = params.get('example');
      if (exampleId) {
        const example = examples.find(e => e.id === exampleId);
        if (example) setInput(example.code);
      } else if (!input) {
        setInput(examples[0].code);
      }
    };
    handleInitialState();

    const handleRestore = (e: CustomEvent) => setInput(e.detail);
    window.addEventListener('restore-history', handleRestore as EventListener);
    
    return () => window.removeEventListener('restore-history', handleRestore as EventListener);
  }, []);

  // Dispatch analysis update event for the Analysis page
  useEffect(() => {
    if (output) {
      window.dispatchEvent(new CustomEvent('rtlcss-analysis-update', { detail: { input: compiledInput, output } }));
    }
  }, [compiledInput, output]);

  // Update history on valid output
  useEffect(() => {
    if (output && !error && input.trim()) {
      const timer = setTimeout(() => {
        addHistory({
          inputCSS: input,
          outputCSS: output,
          inputPreview: input.substring(0, 100).replace(/\n/g, ' ') + '...',
          transformTime: stats.transformTime
        });
      }, 2000); // debounce history additions
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [output, error, input]);

  // Handle minification
  useEffect(() => {
    if (isMinified && output && !error) {
      try {
        const result = minify(output).css;
        setMinifiedOutput(result);
        setMinifiedStats({
          before: new Blob([output]).size,
          after: new Blob([result]).size
        });
      } catch (e) {
        console.error("Minification error");
      }
    } else {
      setMinifiedOutput('');
    }
  }, [output, isMinified, error]);

  const finalOutput = isMinified && minifiedOutput ? minifiedOutput : output;

  // Actions
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(finalOutput);
      toast({ title: t('Copy Output'), description: "Copied to clipboard." });
    } catch (err) {
      toast({ variant: "destructive", title: "Failed to copy" });
    }
  };

  const handleShare = () => {
    const url = generateShareURL();
    navigator.clipboard.writeText(url);
    toast({ title: "Link copied!", description: "Share URL copied to clipboard." });
  };

  const handleDownload = () => {
    if (!finalOutput) return;
    const blob = new Blob([finalOutput], { type: 'text/css;charset=utf-8' });
    saveAs(blob, isMinified ? 'output-rtl.min.css' : 'output-rtl.css');
    toast({ title: t('Download'), description: "File saved to your device." });
  };

  const handleFormat = () => {
    if (!input) return;
    const formatted = beautifyCSS(input, { indent_size: 2, newline_between_rules: true });
    setInput(formatted);
    toast({ title: "CSS formatted" });
  };

  const loadExample = (code: string) => {
    setInput(code);
    window.history.replaceState({}, '', window.location.pathname);
  };

  const handleFileUpload = (file: File) => {
    if (!file.name.endsWith('.css')) {
      toast({ variant: "destructive", title: "Invalid file", description: "Please upload a .css file" });
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      setInput(e.target?.result as string);
      toast({ title: "File loaded", description: file.name });
    };
    reader.readAsText(file);
  };

  // Keyboard shortcuts
  useKeyboardShortcuts({
    onCopyOutput: handleCopy,
    onToggleDiff: () => setShowDiff(d => !d),
    onFormat: handleFormat,
    onCopyShare: handleShare,
  });

  return (
    <div 
      className="flex flex-col h-[calc(100vh-3.5rem)] bg-background w-full relative"
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
          handleFileUpload(e.dataTransfer.files[0]);
        }
      }}
    >
      {isDragging && (
        <div className="absolute inset-0 z-50 bg-primary/20 backdrop-blur-sm border-4 border-dashed border-primary flex items-center justify-center pointer-events-none">
          <div className="bg-card p-6 rounded-lg shadow-xl flex flex-col items-center gap-4">
            <Upload className="w-12 h-12 text-primary animate-bounce" />
            <h2 className="text-2xl font-bold">Drop CSS file to load</h2>
          </div>
        </div>
      )}

      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between px-2 sm:px-4 py-2 border-b border-border bg-muted/10 shrink-0 gap-2">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 hide-scrollbar">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="h-8 gap-1 bg-card whitespace-nowrap">
                {t('Examples')} <ChevronDown className="h-3 w-3 opacity-50" />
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

          <div className="w-px h-4 bg-border mx-1" />

          <LanguageSelector language={language} onChange={setLanguage} />

          <div className="w-px h-4 bg-border mx-1" />

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
                <Palette className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-48 h-64 overflow-auto">
              <DropdownMenuLabel>Editor Theme</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuRadioGroup value={editorTheme} onValueChange={(v) => setEditorTheme(v as EditorTheme)}>
                {themes.map(t => (
                  <DropdownMenuRadioItem key={t} value={t}>{t}</DropdownMenuRadioItem>
                ))}
              </DropdownMenuRadioGroup>
            </DropdownMenuContent>
          </DropdownMenu>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground" onClick={() => fileInputRef.current?.click()}>
                <Upload className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>{t('Upload')}</TooltipContent>
          </Tooltip>
          <input type="file" accept=".css" className="hidden" ref={fileInputRef} onChange={(e) => {
            if (e.target.files?.[0]) handleFileUpload(e.target.files[0]);
            e.target.value = '';
          }} />

          <ImportURLDialog onImport={setInput} />

          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground" onClick={handleFormat}>
                <Wand2 className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>{t('Format')}</TooltipContent>
          </Tooltip>

          <BatchConvertDialog options={options} />
          <PluginPlaygroundDialog inputCSS={compiledInput} />
          <GistDialog css={finalOutput} onImport={setInput} />
          <CodeSnippetDialog options={options} />
        </div>

        <div className="flex items-center gap-1 sm:gap-2">
          {activeTab === 'editor' && (
            <div className="flex items-center bg-muted/50 rounded-md p-0.5 border">
              <Button 
                variant={!showDiff ? "secondary" : "ghost"} 
                size="sm" 
                className="h-7 px-2.5 text-xs shadow-none" 
                onClick={() => setShowDiff(false)}
              >
                {t('Editor')}
              </Button>
              <Button 
                variant={showDiff ? "secondary" : "ghost"} 
                size="sm" 
                className="h-7 px-2.5 text-xs shadow-none gap-1.5" 
                onClick={() => setShowDiff(true)}
              >
                <GitCompare className="h-3 w-3" /> {t('Diff')}
              </Button>
            </div>
          )}

          <div className="flex items-center bg-muted/50 rounded-md p-0.5 border ml-1">
            <Button 
              variant={activeTab === 'editor' ? "secondary" : "ghost"} 
              size="sm" 
              className="h-7 px-2.5 text-xs shadow-none" 
              onClick={() => setActiveTab('editor')}
            >
              {t('Editor')}
            </Button>
            <Button 
              variant={activeTab === 'preview' ? "secondary" : "ghost"} 
              size="sm" 
              className="h-7 px-2.5 text-xs shadow-none" 
              onClick={() => setActiveTab('preview')}
            >
              {t('Preview')}
            </Button>
          </div>

          <div className="w-px h-4 bg-border mx-1 hidden sm:block" />

          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                variant={isMinified ? "secondary" : "ghost"} 
                size="icon" 
                className="h-8 w-8 text-muted-foreground hover:text-foreground" 
                onClick={() => setIsMinified(!isMinified)}
              >
                <Minimize2 className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>{t('Minify')}</TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                variant={showInlineDiff ? "secondary" : "ghost"}
                size="icon"
                className="h-8 w-8 text-muted-foreground hover:text-foreground"
                onClick={() => setShowInlineDiff(d => !d)}
              >
                <GitCompare className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>Inline Diff</TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground" onClick={handleShare}>
                <Share2 className="h-4 w-4" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>{t('Share')}</TooltipContent>
          </Tooltip>

          <EmbedDialog css={input} options={options} />
          <TwitterShareButton css={input} transformTime={stats.transformTime} />

          <div className="w-px h-4 bg-border mx-1 hidden sm:block" />

          <Button variant="outline" size="sm" className="h-8 gap-2 bg-card hidden sm:flex" onClick={handleCopy} disabled={!finalOutput || !!error}>
            <Copy className="h-4 w-4" />
            <span>{t('Copy Output')}</span>
          </Button>
          <Button variant="default" size="sm" className="h-8 gap-2" onClick={handleDownload} disabled={!finalOutput || !!error}>
            <Download className="h-4 w-4" />
            <span className="hidden sm:inline">{t('Download')}</span>
          </Button>
        </div>
      </div>

      {/* Editor / Preview Area */}
      <div className="flex-1 p-2 sm:p-4 overflow-hidden flex flex-col gap-4">
        {activeTab === 'preview' ? (
          <VisualPreview ltrCSS={input} rtlCSS={finalOutput} />
        ) : (
          <PanelGroup direction="horizontal" className="h-full rounded-lg overflow-hidden border border-border shadow-sm">
            <Panel defaultSize={50} minSize={20}>
              <EditorPane
                label={t('LTR Input')}
                value={input}
                onChange={setInput}
                placeholder="/* Paste your LTR CSS here or load an example */"
                className="rounded-none border-0 border-r"
                themeName={editorTheme}
                enableAutocomplete
              />
            </Panel>
            
            <PanelResizeHandle className="w-2 bg-muted hover:bg-primary/20 hover:w-2 transition-colors cursor-col-resize flex items-center justify-center group relative z-10">
              <div className="w-0.5 h-8 bg-border group-hover:bg-primary rounded-full transition-colors" />
            </PanelResizeHandle>
            
            <Panel defaultSize={50} minSize={20}>
              {showDiff ? (
                <DiffViewer input={input} output={finalOutput} />
              ) : (
                <EditorPane
                  label={t('RTL Output')}
                  value={finalOutput}
                  readOnly
                  error={error}
                  className="rounded-none border-0"
                  themeName={editorTheme}
                  showInlineDiff={showInlineDiff}
                  inputCSSForDiff={compiledInput}
                />
              )}
            </Panel>
          </PanelGroup>
        )}
        
        {/* Stats Panel (collapsible or always visible based on design, making it visible here for space) */}
        <StatsPanel input={input} output={finalOutput} transformTime={stats.transformTime} />
      </div>

      {/* Status Bar */}
      <div className="h-8 border-t border-border bg-muted/30 px-4 flex items-center justify-between text-xs text-muted-foreground font-mono shrink-0 overflow-x-auto hide-scrollbar">
        <div className="flex items-center gap-4 whitespace-nowrap">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
            RTLCSS v4.3.0
          </span>
          <span className="bg-primary/10 text-primary px-1.5 py-0.5 rounded font-medium text-[10px]">
            Worker
          </span>
          {error ? (
            <span className="text-destructive font-medium">Error: Invalid CSS</span>
          ) : isProcessing ? (
            <span className="text-primary/70 animate-pulse">Processing...</span>
          ) : (
            <span className="text-foreground/70">{t('Ready')}</span>
          )}
        </div>
        
        <div className="flex items-center gap-4 whitespace-nowrap ml-4">
          <span>{t('Input')}: {input.split('\n').length} {t('lines')} / {input.length} {t('chars')}</span>
          
          {isMinified && minifiedStats.before > 0 ? (
            <span className="text-green-600 dark:text-green-400">
              Minified: -{Math.round((1 - minifiedStats.after / minifiedStats.before) * 100)}% 
              ({(minifiedStats.before / 1024).toFixed(1)}KB &rarr; {(minifiedStats.after / 1024).toFixed(1)}KB)
            </span>
          ) : (
            <span>{t('Output')}: {finalOutput.split('\n').length} {t('lines')} / {finalOutput.length} {t('chars')}</span>
          )}
          
          <span className="bg-primary/10 text-primary px-2 py-0.5 rounded-sm font-medium hidden sm:inline-block">
            {stats.transformTime}ms
          </span>
        </div>
      </div>
    </div>
  );
}
