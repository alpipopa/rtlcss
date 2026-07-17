import { useState, useEffect } from 'react';

export interface RTLCSSOptions {
  autoRename: boolean;
  autoRenameStrict: boolean;
  clean: boolean;
  greedy: boolean;
  processUrls: boolean;
  processRuleNames: boolean;
  processDeclarationValues: boolean;
  useCalc: boolean;
  blacklist: string[];
  stringMap: Array<{
    name: string;
    priority: number;
    exclusive: boolean;
    search: string | string[];
    replace: string | string[];
  }>;
}

export const defaultOptions: RTLCSSOptions = {
  autoRename: false,
  autoRenameStrict: false,
  clean: true,
  greedy: false,
  processUrls: false,
  processRuleNames: false,
  processDeclarationValues: true,
  useCalc: false,
  blacklist: [],
  stringMap: []
};

export function useOptions() {
  const [options, setOptions] = useState<RTLCSSOptions>(() => {
    const saved = localStorage.getItem('rtlcss-options');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return { ...defaultOptions, ...parsed };
      } catch (e) {
        return defaultOptions;
      }
    }
    return defaultOptions;
  });

  useEffect(() => {
    localStorage.setItem('rtlcss-options', JSON.stringify(options));
  }, [options]);

  const updateOption = <K extends keyof RTLCSSOptions>(key: K, value: RTLCSSOptions[K]) => {
    setOptions(prev => ({ ...prev, [key]: value }));
  };

  const resetOptions = () => setOptions(defaultOptions);

  return { options, updateOption, resetOptions, setOptions };
}
