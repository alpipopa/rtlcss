import { useState, useEffect } from 'react';

export function useShareURL(input: string, options: any) {
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#share=')) {
        try {
          const decoded = decodeURIComponent(hash.replace('#share=', ''));
          const json = atob(decoded);
          const parsed = JSON.parse(json);
          if (parsed.css) {
            // Can be used to set initial state in Playground if needed, 
            // but we'll return this to the component to handle.
          }
        } catch (e) {
          console.error("Invalid share link");
        }
      }
    };
    handleHash();
  }, []);

  const generateShareURL = () => {
    const data = JSON.stringify({ css: input, options });
    const encoded = btoa(encodeURIComponent(data));
    const url = new URL(window.location.href);
    url.hash = `share=${encoded}`;
    return url.toString();
  };

  return { generateShareURL };
}
