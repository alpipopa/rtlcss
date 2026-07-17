import { useState, useEffect } from 'react';

export interface HistoryEntry {
  id: string;
  timestamp: number;
  inputPreview: string;
  inputCSS: string;
  outputCSS: string;
  transformTime: number;
}

export function useHistory() {
  const [history, setHistory] = useState<HistoryEntry[]>(() => {
    const saved = localStorage.getItem('rtlcss_history');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem('rtlcss_history', JSON.stringify(history));
  }, [history]);

  const addHistory = (entry: Omit<HistoryEntry, 'id' | 'timestamp'>) => {
    const newEntry: HistoryEntry = {
      ...entry,
      id: Date.now().toString(),
      timestamp: Date.now(),
    };
    setHistory(prev => {
      const updated = [newEntry, ...prev];
      // Store last 20 transforms
      return updated.slice(0, 20);
    });
  };

  const clearHistory = () => {
    setHistory([]);
  };

  return { history, addHistory, clearHistory };
}
