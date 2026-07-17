import rtlcss from 'rtlcss';

self.onmessage = (e) => {
  try {
    const start = performance.now();
    const config = e.data.options;
    
    // convert blacklist array to object record
    const blacklistObj = config.blacklist.reduce((acc: any, curr: string) => {
      if (curr.trim()) acc[curr.trim()] = true;
      return acc;
    }, {} as Record<string, boolean>);

    const finalConfig = {
      ...config,
      blacklist: blacklistObj
    };

    const output = rtlcss.process(e.data.css, finalConfig);
    const end = performance.now();
    
    self.postMessage({ 
      success: true, 
      output,
      stats: {
        transformTime: Math.round(end - start)
      }
    });
  } catch (err: any) {
    self.postMessage({ success: false, error: String(err) });
  }
};
