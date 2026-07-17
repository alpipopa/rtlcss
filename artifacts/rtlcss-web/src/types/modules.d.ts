declare module 'csso' {
  export function minify(css: string, options?: object): { css: string };
}

declare module 'rtlcss' {
  export function process(css: string, options?: object, plugins?: unknown[], hooks?: object): string;
}
