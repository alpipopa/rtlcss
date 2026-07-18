import { useState } from 'react';
import { Panel, PanelGroup, PanelResizeHandle } from 'react-resizable-panels';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/hooks/useLanguage';
import { Smartphone, Tablet, Monitor, Zap, ChevronDown } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';

interface VisualPreviewProps {
  ltrCSS: string;
  rtlCSS: string;
}

type Viewport = 'mobile' | 'tablet' | 'desktop';

const defaultHtml = [
  '<div class="card">',
  '  <h2>Sample Content</h2>',
  '  <p>This is a paragraph of text to demonstrate text alignment and float.</p>',
  '  <button>Click Me</button>',
  '  <nav>',
  '    <a href="#">Link 1</a>',
  '    <a href="#">Link 2</a>',
  '  </nav>',
  '  <input type="text" placeholder="Type here..." />',
  '</div>',
].join('\n');

const basicCardHtml = [
  '<div class="card" style="padding:16px;border:1px solid #ccc;border-radius:8px;max-width:400px;">',
  '  <h2 style="margin:0 0 8px;">Card Title</h2>',
  '  <p style="margin:0 0 12px;">This is a card component with some descriptive text content.</p>',
  '  <button style="margin-right:8px;padding:8px 16px;">Primary</button>',
  '  <ul style="margin-top:12px;padding-left:20px;">',
  '    <li>Item One</li>',
  '    <li>Item Two</li>',
  '    <li>Item Three</li>',
  '  </ul>',
  '</div>',
].join('\n');

const formLayoutHtml = [
  '<form style="max-width:400px;padding:16px;border:1px solid #ccc;border-radius:8px;">',
  '  <div style="margin-bottom:12px;">',
  '    <label style="display:block;margin-bottom:4px;font-weight:bold;">Name</label>',
  '    <input type="text" placeholder="Enter your name" style="width:100%;padding:8px;box-sizing:border-box;border:1px solid #ccc;border-radius:4px;" />',
  '  </div>',
  '  <div style="margin-bottom:12px;">',
  '    <label style="display:block;margin-bottom:4px;font-weight:bold;">Email</label>',
  '    <input type="email" placeholder="Enter your email" style="width:100%;padding:8px;box-sizing:border-box;border:1px solid #ccc;border-radius:4px;" />',
  '  </div>',
  '  <button type="submit" style="padding:10px 20px;background:#0066cc;color:#fff;border:none;border-radius:4px;cursor:pointer;">Submit</button>',
  '</form>',
].join('\n');

const navigationHtml = [
  '<header style="background:#222;color:#fff;padding:12px 20px;">',
  '  <nav style="display:flex;align-items:center;gap:16px;">',
  '    <span style="font-weight:bold;font-size:1.2em;">Logo</span>',
  '    <ul style="list-style:none;margin:0;padding:0;display:flex;gap:12px;flex:1;">',
  '      <li><a href="#" style="color:#fff;text-decoration:none;">Home</a></li>',
  '      <li><a href="#" style="color:#fff;text-decoration:none;">About</a></li>',
  '      <li><a href="#" style="color:#fff;text-decoration:none;">Contact</a></li>',
  '    </ul>',
  '    <input type="search" placeholder="Search..." style="padding:6px 10px;border-radius:4px;border:none;" />',
  '  </nav>',
  '</header>',
].join('\n');

const dashboardGridHtml = [
  '<div style="display:flex;min-height:200px;">',
  '  <aside style="width:160px;background:#f5f5f5;padding:16px;border-right:1px solid #ddd;">',
  '    <a href="#" style="display:block;margin-bottom:8px;">Dashboard</a>',
  '    <a href="#" style="display:block;margin-bottom:8px;">Reports</a>',
  '    <a href="#" style="display:block;margin-bottom:8px;">Settings</a>',
  '  </aside>',
  '  <main style="flex:1;padding:16px;">',
  '    <h1 style="margin:0 0 16px;">Dashboard</h1>',
  '    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;">',
  '      <div style="background:#e8f4fd;padding:16px;border-radius:8px;text-align:center;"><strong>Users</strong><br/>1,234</div>',
  '      <div style="background:#e8fde8;padding:16px;border-radius:8px;text-align:center;"><strong>Revenue</strong><br/>$5,678</div>',
  '      <div style="background:#fdf8e8;padding:16px;border-radius:8px;text-align:center;"><strong>Orders</strong><br/>910</div>',
  '    </div>',
  '  </main>',
  '</div>',
].join('\n');

interface TemplateOption {
  name: string;
  html: string;
}

const templates: TemplateOption[] = [
  { name: 'Basic Card', html: basicCardHtml },
  { name: 'Form Layout', html: formLayoutHtml },
  { name: 'Navigation', html: navigationHtml },
  { name: 'Dashboard Grid', html: dashboardGridHtml },
];

function buildSrcDoc(dir: 'ltr' | 'rtl', css: string, html: string): string {
  return (
    '<!DOCTYPE html><html dir="' +
    dir +
    '"><head><style>body{font-family:system-ui,sans-serif;padding:20px;background:#fff;color:#000;}' +
    css +
    '</style></head><body>' +
    html +
    '</body></html>'
  );
}

function formatTime(ms: number | null): string {
  if (ms === null) return '\u2014ms';
  return ms.toFixed(2) + 'ms';
}

function getViewportLabel(viewport: Viewport): string {
  if (viewport === 'mobile') return 'Mobile (375px)';
  if (viewport === 'tablet') return 'Tablet (768px)';
  return 'Desktop (100%)';
}

export function VisualPreview({ ltrCSS, rtlCSS }: VisualPreviewProps) {
  const { t } = useLanguage();
  const [html, setHtml] = useState(defaultHtml);
  const [viewport, setViewport] = useState<Viewport>('desktop');
  const [showPerf, setShowPerf] = useState(false);
  const [ltrTime, setLtrTime] = useState<number | null>(null);
  const [rtlTime, setRtlTime] = useState<number | null>(null);
  const [activeTpl, setActiveTpl] = useState<string>('Custom');

  const handleSetHtml = (newHtml: string, tplName: string) => {
    if (showPerf) {
      const t0 = performance.now();
      setHtml(newHtml);
      const t1 = performance.now();
      setLtrTime(t1 - t0);
      const t2 = performance.now();
      setRtlTime(t2 - t1);
    } else {
      setHtml(newHtml);
    }
    setActiveTpl(tplName);
  };

  const handleHtmlChange = (val: string) => {
    setHtml(val);
    setActiveTpl('Custom');
  };

  const iframeWrapperClass = cn(
    'flex-1 overflow-auto flex',
    viewport === 'mobile' || viewport === 'tablet' ? 'justify-center py-2' : '',
  );

  const iframeInnerClass = cn(
    'h-full',
    viewport === 'mobile' ? 'max-w-[375px] w-full shadow-lg border rounded' : '',
    viewport === 'tablet' ? 'max-w-[768px] w-full shadow-lg border rounded' : '',
    viewport === 'desktop' ? 'w-full' : '',
  );

  return (
    <div className="flex flex-col h-full bg-background gap-4">
      {/* Top Control Bar */}
      <div className="shrink-0 flex items-center gap-2 flex-wrap">
        {/* Viewport switcher */}
        <div className="flex items-center gap-1 border rounded-md p-0.5">
          <Button
            variant={viewport === 'mobile' ? 'secondary' : 'ghost'}
            size="sm"
            className="h-7 w-7 p-0"
            onClick={() => setViewport('mobile')}
            title="Mobile (375px)"
          >
            <Smartphone className="h-3.5 w-3.5" />
          </Button>
          <Button
            variant={viewport === 'tablet' ? 'secondary' : 'ghost'}
            size="sm"
            className="h-7 w-7 p-0"
            onClick={() => setViewport('tablet')}
            title="Tablet (768px)"
          >
            <Tablet className="h-3.5 w-3.5" />
          </Button>
          <Button
            variant={viewport === 'desktop' ? 'secondary' : 'ghost'}
            size="sm"
            className="h-7 w-7 p-0"
            onClick={() => setViewport('desktop')}
            title="Desktop (100%)"
          >
            <Monitor className="h-3.5 w-3.5" />
          </Button>
        </div>

        {/* Template presets dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="h-7 gap-1 text-xs">
              Template
              <ChevronDown className="h-3 w-3" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            {templates.map((tpl) => (
              <DropdownMenuItem
                key={tpl.name}
                onSelect={() => handleSetHtml(tpl.html, tpl.name)}
              >
                {tpl.name}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Performance toggle */}
        <Button
          variant={showPerf ? 'secondary' : 'outline'}
          size="sm"
          className="h-7 gap-1 text-xs"
          onClick={() => setShowPerf((p) => !p)}
        >
          <Zap className="h-3.5 w-3.5" />
          Perf
        </Button>
      </div>

      {/* HTML Textarea */}
      <div className="h-32 shrink-0 border rounded-md overflow-hidden flex flex-col bg-card">
        <div className="px-3 py-1.5 border-b bg-muted/30 text-xs font-medium flex items-center justify-between">
          <span>HTML Template</span>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-[10px] h-4 px-1">
              {getViewportLabel(viewport)}
            </Badge>
            <Badge variant="outline" className="text-[10px] h-4 px-1">
              {activeTpl}
            </Badge>
          </div>
        </div>
        <Textarea
          value={html}
          onChange={(e) => handleHtmlChange(e.target.value)}
          className="flex-1 border-0 resize-none rounded-none focus-visible:ring-0 p-3 font-mono text-xs"
        />
      </div>

      {/* Preview panels */}
      <div className="flex-1 border rounded-md overflow-hidden">
        <PanelGroup direction="horizontal">
          <Panel defaultSize={50} minSize={20}>
            <div className="h-full flex flex-col">
              <div className="px-3 py-1.5 border-b bg-muted/30 text-xs font-medium flex justify-between shrink-0">
                <span>{t('LTR Input')} (dir="ltr")</span>
              </div>
              <div className={iframeWrapperClass}>
                <iframe
                  className={iframeInnerClass}
                  srcDoc={buildSrcDoc('ltr', ltrCSS, html)}
                  title="LTR Preview"
                  sandbox="allow-same-origin allow-scripts"
                />
              </div>
            </div>
          </Panel>
          <PanelResizeHandle className="w-1 bg-border hover:bg-primary/20 transition-colors cursor-col-resize z-10" />
          <Panel defaultSize={50} minSize={20}>
            <div className="h-full flex flex-col border-l border-border">
              <div className="px-3 py-1.5 border-b bg-muted/30 text-xs font-medium flex justify-between shrink-0">
                <span>{t('RTL Output')} (dir="rtl")</span>
              </div>
              <div className={iframeWrapperClass}>
                <iframe
                  className={iframeInnerClass}
                  srcDoc={buildSrcDoc('rtl', rtlCSS, html)}
                  title="RTL Preview"
                  sandbox="allow-same-origin allow-scripts"
                />
              </div>
            </div>
          </Panel>
        </PanelGroup>
      </div>

      {/* Performance badges */}
      {showPerf && (
        <div className="shrink-0 flex items-center gap-3 px-1">
          <span className="text-xs text-muted-foreground">Render timing:</span>
          <Badge variant="secondary" className="text-xs">
            {'LTR: ' + formatTime(ltrTime)}
          </Badge>
          <Badge variant="secondary" className="text-xs">
            {'RTL: ' + formatTime(rtlTime)}
          </Badge>
        </div>
      )}
    </div>
  );
}
