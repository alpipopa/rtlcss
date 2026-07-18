---
name: RTLCSS Web App
description: Key decisions, gotchas, and conventions for the RTLCSS LTR→RTL playground at artifacts/rtlcss-web
---

## Stack
React + Vite + TypeScript + Tailwind CSS + shadcn/ui. Wouter for routing. CodeMirror v6 for editors. pnpm workspace monorepo.

## Critical Rules

**Why:** These caused real failures during development and must be respected by any future agent touching this project.

1. **No backtick template literals in JSX.** Vite's Babel parser rejects backtick (`` ` ``) as a JSX attribute value or JSX child. Always return template literal strings from helper functions, never inline.
2. **JSX files must use `.tsx` extension.** A `.ts` file with JSX (e.g. `<Provider>`) causes a Vite parse error. This burned us on `useLanguage.ts` → renamed to `useLanguage.tsx`.
3. **Editor theme default is `'dracula'`, not `'oneDark'`.** The `@uiw/codemirror-themes-all` package does NOT export `oneDark`. Valid keys are in `THEME_LABELS` inside `useEditorTheme.ts`.
4. **`csso` and `rtlcss` have no bundled type declarations.** Type stubs live in `src/types/modules.d.ts` (frontend) and `src/types/modules.d.ts` (api-server). Do not delete these.
5. **PostCSS `path`/`fs`/`source-map-js` browser warnings** are harmless — Vite stubs Node internals automatically. Do not try to suppress them.

## Architecture

- `compiledInput` in Playground.tsx sits ABOVE the `useRTLCSS()` call — must be declared before it's used (plain variable, not state).
- Analysis page (`/analysis`) receives CSS via `window.dispatchEvent(new CustomEvent('rtlcss-analysis-update', { detail: { input, output } }))` fired from Playground.tsx.
- API server endpoint: `POST /api/convert` and `GET /api/convert?css=...` — both return `{ output, transformTime, inputLength, outputLength }`.
- Web Worker (`src/workers/rtlcss.worker.ts`) runs RTLCSS off the main thread; `useRTLCSS.ts` manages it.

## Feature Map (31 total features across 2 phases)
Phase 1 (15): editor, options, directives, about, share URL, diff view, visual preview, file upload, import URL, presets, stats panel, history, shortcuts, code snippet, i18n EN/AR.
Phase 2 (16): SCSS compile, inline diff, autocomplete, RTL readiness score, selector analysis, version comparison, batch ZIP, plugin playground, GitHub Gist, VSCode/embed snippets, responsive preview, HTML templates, perf measurement, embed dialog, Twitter share, REST API.

**How to apply:** Before adding any feature, check this list to avoid duplicating existing functionality.
