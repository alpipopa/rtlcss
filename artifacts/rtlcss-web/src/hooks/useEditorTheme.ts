import { useState, useEffect } from 'react';
import * as themes from '@uiw/codemirror-themes-all';

// Only real extension-valued exports, not settings/style/init helpers
export type EditorTheme =
  | 'abcdef' | 'abyss' | 'androidstudio' | 'andromeda' | 'atomone' | 'aura'
  | 'basicDark' | 'basicLight' | 'bbedit' | 'bespin' | 'consoleDark' | 'consoleLight'
  | 'copilot' | 'darcula' | 'dracula' | 'duotoneDark' | 'duotoneLight' | 'eclipse'
  | 'githubDark' | 'githubLight' | 'gruvboxDark' | 'gruvboxLight' | 'kimbie'
  | 'material' | 'materialDark' | 'materialLight' | 'monokai' | 'monokaiDimmed'
  | 'noctisLilac' | 'nord' | 'okaidia' | 'quietlight' | 'red' | 'solarizedDark'
  | 'solarizedLight' | 'sublime' | 'tokyoNight' | 'tokyoNightStorm' | 'tokyoNightDay'
  | 'tomorrowNightBlue' | 'vscodeLight' | 'vscodeDark' | 'whiteDark' | 'whiteLight'
  | 'xcodeDark' | 'xcodeLight';

export const THEME_LABELS: Record<EditorTheme, string> = {
  abcdef: 'Abcdef', abyss: 'Abyss', androidstudio: 'Android Studio',
  andromeda: 'Andromeda', atomone: 'Atom One', aura: 'Aura',
  basicDark: 'Basic Dark', basicLight: 'Basic Light', bbedit: 'BBEdit',
  bespin: 'Bespin', consoleDark: 'Console Dark', consoleLight: 'Console Light',
  copilot: 'Copilot', darcula: 'Darcula', dracula: 'Dracula',
  duotoneDark: 'Duotone Dark', duotoneLight: 'Duotone Light', eclipse: 'Eclipse',
  githubDark: 'GitHub Dark', githubLight: 'GitHub Light',
  gruvboxDark: 'Gruvbox Dark', gruvboxLight: 'Gruvbox Light', kimbie: 'Kimbie',
  material: 'Material', materialDark: 'Material Dark', materialLight: 'Material Light',
  monokai: 'Monokai', monokaiDimmed: 'Monokai Dimmed', noctisLilac: 'Noctis Lilac',
  nord: 'Nord', okaidia: 'Okaidia', quietlight: 'Quiet Light', red: 'Red',
  solarizedDark: 'Solarized Dark', solarizedLight: 'Solarized Light', sublime: 'Sublime',
  tokyoNight: 'Tokyo Night', tokyoNightStorm: 'Tokyo Night Storm',
  tokyoNightDay: 'Tokyo Night Day', tomorrowNightBlue: 'Tomorrow Night Blue',
  vscodeLight: 'VS Code Light', vscodeDark: 'VS Code Dark',
  whiteDark: 'White Dark', whiteLight: 'White Light',
  xcodeDark: 'Xcode Dark', xcodeLight: 'Xcode Light',
};

export function useEditorTheme() {
  const [editorTheme, setEditorTheme] = useState<EditorTheme>(() => {
    return (localStorage.getItem('rtlcss_editor_theme') as EditorTheme) || 'dracula';
  });

  useEffect(() => {
    localStorage.setItem('rtlcss_editor_theme', editorTheme);
  }, [editorTheme]);

  return { editorTheme, setEditorTheme, themes: Object.keys(THEME_LABELS) as EditorTheme[] };
}
