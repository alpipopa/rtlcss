import { useState } from 'react';
import { Panel, PanelGroup, PanelResizeHandle } from 'react-resizable-panels';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useLanguage } from '@/hooks/useLanguage';

interface VisualPreviewProps {
  ltrCSS: string;
  rtlCSS: string;
}

const defaultHtml = `
<div class="card">
  <h2>Sample Content</h2>
  <p>This is a paragraph of text to demonstrate text alignment and float.</p>
  <button>Click Me</button>
  <nav>
    <a href="#">Link 1</a>
    <a href="#">Link 2</a>
  </nav>
  <input type="text" placeholder="Type here..." />
</div>
`;

export function VisualPreview({ ltrCSS, rtlCSS }: VisualPreviewProps) {
  const { t } = useLanguage();
  const [html, setHtml] = useState(defaultHtml);

  const getSrcDoc = (dir: 'ltr' | 'rtl', css: string) => {
    return `<!DOCTYPE html><html dir="${dir}"><head><style>body{font-family:system-ui,sans-serif;padding:20px;background:#fff;color:#000;}${css}</style></head><body>${html}</body></html>`;
  };

  return (
    <div className="flex flex-col h-full bg-background gap-4">
      <div className="h-32 shrink-0 border rounded-md overflow-hidden flex flex-col bg-card">
        <div className="px-3 py-1.5 border-b bg-muted/30 text-xs font-medium">
          HTML Template
        </div>
        <Textarea 
          value={html} 
          onChange={(e) => setHtml(e.target.value)} 
          className="flex-1 border-0 resize-none rounded-none focus-visible:ring-0 p-3 font-mono text-xs"
        />
      </div>
      
      <div className="flex-1 border rounded-md overflow-hidden">
        <PanelGroup direction="horizontal">
          <Panel defaultSize={50} minSize={20}>
            <div className="h-full flex flex-col">
              <div className="px-3 py-1.5 border-b bg-muted/30 text-xs font-medium flex justify-between">
                <span>{t('LTR Input')} (dir="ltr")</span>
              </div>
              <iframe 
                className="flex-1 w-full bg-white" 
                srcDoc={getSrcDoc('ltr', ltrCSS)}
                title="LTR Preview"
                sandbox="allow-same-origin allow-scripts"
              />
            </div>
          </Panel>
          <PanelResizeHandle className="w-1 bg-border hover:bg-primary/20 transition-colors cursor-col-resize z-10" />
          <Panel defaultSize={50} minSize={20}>
            <div className="h-full flex flex-col border-l border-border">
              <div className="px-3 py-1.5 border-b bg-muted/30 text-xs font-medium flex justify-between">
                <span>{t('RTL Output')} (dir="rtl")</span>
              </div>
              <iframe 
                className="flex-1 w-full bg-white" 
                srcDoc={getSrcDoc('rtl', rtlCSS)}
                title="RTL Preview"
                sandbox="allow-same-origin allow-scripts"
              />
            </div>
          </Panel>
        </PanelGroup>
      </div>
    </div>
  );
}
