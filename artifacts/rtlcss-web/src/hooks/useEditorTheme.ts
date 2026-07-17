import { useState, useEffect } from 'react';
import * as themes from '@uiw/codemirror-themes-all';

export type EditorTheme = keyof typeof themes;

export function useEditorTheme() {
  const [editorTheme, setEditorTheme] = useState<EditorTheme>(() => {
    return (localStorage.getItem('rtlcss_editor_theme') as EditorTheme) || 'oneDark';
  });

  useEffect(() => {
    localStorage.setItem('rtlcss_editor_theme', editorTheme);
  }, [editorTheme]);

  return { editorTheme, setEditorTheme, themes: Object.keys(themes) as EditorTheme[] };
}
