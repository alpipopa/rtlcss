import { useState, useEffect } from 'react';
import { RTLCSSOptions, defaultOptions } from './useOptions';

export interface Preset {
  id: string;
  name: string;
  options: RTLCSSOptions;
  isBuiltIn: boolean;
}

const builtInPresets: Preset[] = [
  { id: 'default', name: 'Default', options: defaultOptions, isBuiltIn: true },
  { 
    id: 'strict', 
    name: 'Strict', 
    options: { ...defaultOptions, autoRename: true, autoRenameStrict: true }, 
    isBuiltIn: true 
  },
  { 
    id: 'aggressive', 
    name: 'Aggressive', 
    options: { ...defaultOptions, autoRename: true, greedy: true, processUrls: true }, 
    isBuiltIn: true 
  }
];

export function usePresets() {
  const [presets, setPresets] = useState<Preset[]>(() => {
    const saved = localStorage.getItem('rtlcss_presets');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return [...builtInPresets, ...parsed];
      } catch (e) {
        return builtInPresets;
      }
    }
    return builtInPresets;
  });

  useEffect(() => {
    const custom = presets.filter(p => !p.isBuiltIn);
    localStorage.setItem('rtlcss_presets', JSON.stringify(custom));
  }, [presets]);

  const savePreset = (name: string, options: RTLCSSOptions) => {
    const newPreset: Preset = {
      id: Date.now().toString(),
      name,
      options,
      isBuiltIn: false
    };
    setPresets(prev => [...prev, newPreset]);
  };

  const deletePreset = (id: string) => {
    setPresets(prev => prev.filter(p => p.id !== id || p.isBuiltIn));
  };

  return { presets, savePreset, deletePreset };
}
