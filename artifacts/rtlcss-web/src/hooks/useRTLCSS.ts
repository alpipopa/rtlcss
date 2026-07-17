import { useState, useEffect, useRef } from 'react';
import { RTLCSSOptions } from './useOptions';

export function useRTLCSS(input: string, options: RTLCSSOptions) {
  const [output, setOutput] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState({ transformTime: 0, changedLines: 0 });
  const [isProcessing, setIsProcessing] = useState(false);
  const workerRef = useRef<Worker | null>(null);

  useEffect(() => {
    workerRef.current = new Worker(new URL('../workers/rtlcss.worker.ts', import.meta.url), { type: 'module' });
    
    workerRef.current.onmessage = (e) => {
      setIsProcessing(false);
      if (e.data.success) {
        setOutput(e.data.output);
        setError(null);
        if (e.data.stats) {
          setStats(prev => ({ ...prev, ...e.data.stats }));
        }
      } else {
        setError(e.data.error);
      }
    };

    return () => {
      workerRef.current?.terminate();
    };
  }, []);

  useEffect(() => {
    setIsProcessing(true);
    const timer = setTimeout(() => {
      if (workerRef.current) {
        workerRef.current.postMessage({ css: input, options });
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [input, options]);

  return { output, error, stats, isProcessing };
}
