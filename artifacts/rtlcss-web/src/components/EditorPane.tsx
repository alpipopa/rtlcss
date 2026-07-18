import { useState, useEffect, useRef } from 'react';
import CodeMirror, { type EditorView } from '@uiw/react-codemirror';
import { css } from '@codemirror/lang-css';
import * as allThemes from '@uiw/codemirror-themes-all';
import { useTheme } from '@/hooks/useTheme';
import { Loader2 } from 'lucide-react';
import type { EditorTheme } from '@/hooks/useEditorTheme';
import { rtlDirectiveAutocomplete } from '@/lib/rtlDirectiveAutocomplete';
import { inlineDiffExtension, setDiffEffect } from '@/lib/inlineDiffExtension';

interface EditorPaneProps {
  value: string;
  onChange?: (value: string) => void;
  readOnly?: boolean;
  label: string;
  error?: string | null;
  placeholder?: string;
  className?: string;
  themeName?: EditorTheme;
  enableAutocomplete?: boolean;
  showInlineDiff?: boolean;
  inputCSSForDiff?: string;
}

export function EditorPane({
  value,
  onChange,
  readOnly = false,
  label,
  error,
  placeholder,
  className = '',
  themeName = 'dracula',
  enableAutocomplete = false,
  showInlineDiff = false,
  inputCSSForDiff = '',
}: EditorPaneProps) {
  const { theme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const editorViewRef = useRef<EditorView | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Dispatch diff effect when inputCSSForDiff changes
  useEffect(() => {
    if (showInlineDiff && editorViewRef.current && inputCSSForDiff) {
      editorViewRef.current.dispatch({ effects: setDiffEffect.of(inputCSSForDiff) });
    }
  }, [showInlineDiff, inputCSSForDiff, value]);

  const extensions = [
    css(),
    ...(enableAutocomplete ? [rtlDirectiveAutocomplete()] : []),
    ...(showInlineDiff ? inlineDiffExtension() : []),
  ];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const allThemesMap = allThemes as Record<string, any>;
  const selectedTheme = theme === 'dark' ? (allThemesMap[themeName] ?? allThemesMap['dracula']) : 'light';

  return (
    <div className={`flex flex-col h-full bg-background border border-border rounded-md overflow-hidden ${className}`}>
      <div className="flex items-center justify-between px-4 py-2 border-b border-border bg-muted/30">
        <span className="text-sm font-medium text-foreground">{label}</span>
      </div>
      <div className="relative flex-1 overflow-hidden group">
        {mounted ? (
          <CodeMirror
            value={value}
            height="100%"
            theme={selectedTheme}
            extensions={extensions}
            onChange={onChange}
            readOnly={readOnly}
            editable={!readOnly}
            placeholder={placeholder}
            className="h-full font-mono text-sm editor-wrapper"
            onCreateEditor={(view) => { editorViewRef.current = view; }}
            basicSetup={{
              lineNumbers: true,
              highlightActiveLineGutter: true,
              highlightSpecialChars: true,
              history: true,
              foldGutter: true,
              drawSelection: true,
              dropCursor: true,
              allowMultipleSelections: true,
              indentOnInput: true,
              syntaxHighlighting: true,
              bracketMatching: true,
              closeBrackets: true,
              autocompletion: true,
              rectangularSelection: true,
              crosshairCursor: true,
              highlightActiveLine: true,
              highlightSelectionMatches: true,
              closeBracketsKeymap: true,
              defaultKeymap: true,
              searchKeymap: true,
              historyKeymap: true,
              foldKeymap: true,
              completionKeymap: true,
              lintKeymap: true,
            }}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-background">
            <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
          </div>
        )}
        
        {error && (
          <div className="absolute bottom-0 left-0 right-0 p-3 text-sm text-destructive-foreground bg-destructive/90 backdrop-blur-sm border-t border-destructive shadow-lg font-mono z-10 transition-all">
            <div className="font-bold mb-1">Syntax Error</div>
            {error}
          </div>
        )}
      </div>
    </div>
  );
}
