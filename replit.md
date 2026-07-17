# RTLCSS Web

أداة ويب احترافية وكاملة لتحويل CSS من اتجاه اليسار-لليمين (LTR) إلى اليمين-لليسار (RTL) باستخدام مكتبة RTLCSS.

## Run & Operate

- `pnpm --filter @workspace/rtlcss-web run dev` — تشغيل التطبيق (workflow مُدار)
- `pnpm --filter @workspace/rtlcss-web run typecheck` — فحص TypeScript

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- React + Vite (react-vite artifact at `/`)
- rtlcss v4 + postcss — تحويل CSS في المتصفح
- @uiw/react-codemirror + @codemirror/lang-css — محرر الكود
- @uiw/codemirror-themes-all — 46 ثيماً للمحرر
- diff — عرض الفروقات
- csso — ضغط CSS
- js-beautify — تنسيق CSS
- file-saver — تنزيل الملفات
- react-resizable-panels — أجزاء قابلة للتغيير الحجم
- recharts — مخطط الإحصائيات

## Where things live

- `artifacts/rtlcss-web/src/pages/` — الصفحات الأربع (Playground, Options, Directives, About)
- `artifacts/rtlcss-web/src/hooks/` — الـ hooks الأساسية
- `artifacts/rtlcss-web/src/components/` — المكونات (DiffViewer, VisualPreview, StatsPanel...)
- `artifacts/rtlcss-web/src/workers/rtlcss.worker.ts` — Web Worker للتحويل
- `artifacts/rtlcss-web/src/lib/` — البيانات (examples, directives)
- `artifacts/rtlcss-web/src/types/modules.d.ts` — تعريفات TypeScript لـ csso و rtlcss

## Features (15)

1. مشاركة عبر URL — ترميز الحالة في hash
2. Diff View — تمييز ملوّن للتغييرات
3. معاينة مرئية — iframes LTR vs RTL
4. رفع الملفات — سحب وإفلات CSS
5. استيراد من رابط — عبر CORS proxy
6. إعدادات مسبقة (Presets)
7. لوحة إحصائيات بمخطط recharts
8. سجل التحويلات السابقة
9. اختصارات لوحة المفاتيح
10. مولّد كود (Node.js / CLI / PostCSS)
11. واجهة عربية RTL كاملة
12. 46 ثيماً للمحرر
13. Web Worker للأداء
14. ضغط CSS (csso)
15. تنسيق تلقائي (js-beautify)

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- تحذيرات `path`/`fs`/`source-map-js` في المتصفح مقبولة — PostCSS يستخدم Node internals لكن Vite يؤمّن stubs تلقائياً
- لا تستخدم `oneDark` كاسم ثيم من `@uiw/codemirror-themes-all` — الأسماء الصحيحة في `THEME_LABELS` بـ `useEditorTheme.ts`
- ملفات `.ts` التي تحتوي JSX يجب أن تكون `.tsx`
