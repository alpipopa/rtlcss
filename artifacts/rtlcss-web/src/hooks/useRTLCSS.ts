import { useState, useEffect } from 'react';
import rtlcss from 'rtlcss';
import { RTLCSSOptions } from './useOptions';

export function useRTLCSS(input: string, options: RTLCSSOptions) {
  const [output, setOutput] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState({ transformTime: 0, changedLines: 0 });

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const start = performance.now();
        // convert blacklist array to object record
        const blacklistObj = options.blacklist.reduce((acc, curr) => {
          if (curr.trim()) acc[curr.trim()] = true;
          return acc;
        }, {} as Record<string, boolean>);

        const config = {
          ...options,
          blacklist: blacklistObj
        };

        const result = rtlcss.process(input, config);
        const end = performance.now();
        
        setOutput(result);
        setError(null);
        setStats({
          transformTime: Math.round(end - start),
          changedLines: 0 // Optional: implement a diff counter if needed
        });
      } catch (err: any) {
        setError(err.message || 'Error processing CSS');
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [input, options]);

  return { output, error, stats };
}
