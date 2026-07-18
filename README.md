<div align="center">

<img src="https://raw.githubusercontent.com/alpipopa/rtlcss/main/artifacts/rtlcss-web/public/favicon.svg" width="64" alt="RTLCSS Logo" />

# RTLCSS Playground

**محرّر تفاعلي لتحويل CSS من اليسار-إلى-اليمين إلى اليمين-إلى-اليسار**  
**Interactive browser-based LTR → RTL CSS converter**

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?logo=typescript)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)](https://react.dev/)
[![RTLCSS](https://img.shields.io/badge/RTLCSS-4.3.0-green)](https://rtlcss.com/)

</div>

---

## العربية 🇸🇦

### ما هو RTLCSS Playground؟

**RTLCSS Playground** هو تطبيق ويب متكامل يتيح للمطورين تحويل أكواد CSS من اتجاه اليسار-إلى-اليمين (LTR) إلى اليمين-إلى-اليسار (RTL) مباشرةً في المتصفح، باستخدام مكتبة [RTLCSS](https://rtlcss.com/) الشهيرة. يعمل التحويل عبر **Web Worker** لضمان عدم تجميد واجهة المستخدم.

---

### ✨ المميزات

#### 🖊️ المحرر
| الميزة | التفاصيل |
|--------|-----------|
| محرر CodeMirror 6 | تلوين صياغي، أرقام أسطر، طي الكتل |
| 46 ثيماً للمحرر | من Dracula إلى Solarized وغيرها |
| دعم SCSS | يُترجم SCSS إلى CSS تلقائياً قبل التحويل |
| إكمال تلقائي | اقتراحات لتوجيهات `/*rtl:…*/` عند الكتابة |
| Inline Diff | تمييز الأسطر المتغيرة داخل المحرر بلون أخضر |
| تنسيق تلقائي | تنسيق الكود بضغطة واحدة |

#### 🔄 التحويل والعرض
| الميزة | التفاصيل |
|--------|-----------|
| تحويل فوري | يعمل في Web Worker لأداء سلس |
| عرض الفرق (Diff) | مقارنة سطر-بسطر بين الإدخال والإخراج |
| معاينة مرئية | إطارا LTR وRTL جنباً إلى جنب |
| قوالب HTML جاهزة | Card، Form، Nav، Dashboard |
| أحجام عرض متعددة | موبايل 375px / تابلت 768px / ديسكتوب |
| ضغط CSS | تصغير الإخراج عبر CSSO |

#### 🛠️ أدوات المطوّر
| الميزة | التفاصيل |
|--------|-----------|
| تحويل دفعي (Batch) | رفع ملفات CSS متعددة وتنزيلها مضغوطة ZIP |
| Plugin Playground | كتابة واختبار RTLCSS plugins مخصصة في المتصفح |
| GitHub Gist | حفظ CSS أو تحميله من Gist |
| مشاركة عبر URL | ترميز الكود والخيارات في الرابط |
| كود جاهز للاستخدام | مقتطفات Node.js، CLI، PostCSS، VSCode، iFrame |
| تضمين (Embed) | توليد كود iFrame للتوثيق |
| مشاركة على X/Twitter | زر مشاركة مع إحصائيات التحويل |

#### 📊 التحليل
| الميزة | التفاصيل |
|--------|-----------|
| RTL Readiness Score | نقاط 0–100 مع تقدير A-F |
| تحليل Selectors | جدول يوضح أي القواعد تغيّرت وكيف |
| مقارنة الإصدارات | Strict مقابل Default مقابل Lenient |

#### ⚙️ الإعدادات والتجربة
| الميزة | التفاصيل |
|--------|-----------|
| خيارات RTLCSS كاملة | تحكم دقيق في كل معاملات المكتبة |
| حفظ Presets | إنشاء وحفظ مجموعات خيارات مسماة |
| سجل التحويلات | آخر 20 عملية تحويل |
| اختصارات لوحة المفاتيح | نسخ، مشاركة، تبديل العرض |
| دعم Drag & Drop | سحب ملف CSS مباشرة على المحرر |
| استيراد من URL | جلب CSS من أي رابط عبر CORS proxy |
| واجهة عربية/إنجليزية | تبديل اللغة من شريط التنقل |
| وضع مظلم/فاتح | يتذكر التفضيل |

#### 🌐 REST API
```
POST /api/convert
Content-Type: application/json

{ "css": ".box { float: left; }", "options": {} }

→ { "output": ".box { float: right; }", "transformTime": 2, ... }
```

---

### 🚀 تشغيل محلي

```bash
# استنساخ المشروع
git clone https://github.com/alpipopa/rtlcss.git
cd rtlcss

# تثبيت الاعتماديات
pnpm install

# تشغيل الواجهة الأمامية
pnpm --filter @workspace/rtlcss-web run dev

# تشغيل الـ API (في نافذة منفصلة)
pnpm --filter @workspace/api-server run dev
```

---

### 🗂️ هيكل المشروع

```
rtlcss/
├── artifacts/
│   ├── rtlcss-web/          # React + Vite (الواجهة الأمامية)
│   │   ├── src/
│   │   │   ├── pages/       # Playground, Options, Directives, About, Analysis
│   │   │   ├── components/  # EditorPane, VisualPreview, BatchConvert…
│   │   │   ├── hooks/       # useRTLCSS, useOptions, useHistory…
│   │   │   ├── lib/         # examples, directives, utils
│   │   │   └── workers/     # rtlcss.worker.ts
│   │   └── ...
│   └── api-server/          # Express REST API
│       └── src/routes/convert.ts
└── ...
```

---

### 🔧 المكدس التقني

- **React 18** + **TypeScript** + **Vite**
- **Tailwind CSS** + **shadcn/ui**
- **CodeMirror 6** (`@uiw/react-codemirror`)
- **RTLCSS 4.3.0** + **PostCSS**
- **Web Workers** للمعالجة خارج الـ main thread
- **Express** لـ REST API
- **pnpm workspaces** (monorepo)

---

---

## English 🇬🇧

### What is RTLCSS Playground?

**RTLCSS Playground** is a feature-complete, browser-based tool for converting LTR (Left-to-Right) CSS to RTL (Right-to-Left) using the [RTLCSS](https://rtlcss.com/) library. All processing runs inside a **Web Worker** to keep the UI responsive at all times.

---

### ✨ Features

#### 🖊️ Editor
| Feature | Details |
|---------|---------|
| CodeMirror 6 | Syntax highlighting, line numbers, code folding |
| 46 editor themes | Dracula, Solarized, Nord, and 43 more |
| SCSS support | Auto-compiles SCSS → CSS before processing |
| RTL directive autocomplete | Suggestions for `/*rtl:…*/` directives as you type |
| Inline Diff | Green-highlighted changed lines in the output pane |
| Auto-format | Beautify CSS with one click |

#### 🔄 Conversion & Preview
| Feature | Details |
|---------|---------|
| Instant conversion | Web Worker–powered, non-blocking |
| Diff view | Line-by-line comparison of input vs output |
| Visual preview | Side-by-side LTR and RTL iframe previews |
| HTML templates | Card, Form, Nav, Dashboard presets |
| Responsive viewports | Mobile 375px / Tablet 768px / Desktop |
| CSS minification | Compress output via CSSO |

#### 🛠️ Developer Tools
| Feature | Details |
|---------|---------|
| Batch convert + ZIP | Upload multiple CSS files, download all converted |
| Plugin Playground | Write and test custom RTLCSS plugins in the browser |
| GitHub Gist | Save output to a Gist or load from an existing one |
| Share via URL | Encode CSS + options into a shareable link |
| Code snippets | Ready-to-use Node.js, CLI, PostCSS, VSCode, iFrame snippets |
| Embed dialog | Generate an iFrame embed code for documentation |
| X / Twitter share | One-click tweet with transform stats |

#### 📊 Analysis
| Feature | Details |
|---------|---------|
| RTL Readiness Score | 0–100 score with A–F grade |
| Selector analysis | Table showing which rules changed and how |
| Version comparison | Strict vs Default vs Lenient options side-by-side |

#### ⚙️ Settings & UX
| Feature | Details |
|---------|---------|
| Full RTLCSS options | Fine-grained control over all library parameters |
| Named presets | Save and reuse option sets |
| Transform history | Last 20 transforms with one-click restore |
| Keyboard shortcuts | Copy, share, toggle diff, format |
| Drag & drop | Drop a `.css` file directly onto the editor |
| Import from URL | Fetch CSS from any URL via CORS proxy |
| Arabic / English UI | Switch language from the navbar |
| Dark / Light mode | Preference persisted across sessions |

#### 🌐 REST API
```
POST /api/convert
Content-Type: application/json

{ "css": ".box { float: left; }", "options": {} }

→ { "output": ".box { float: right; }", "transformTime": 2, "inputLength": 22, "outputLength": 23 }
```

Also available as a `GET` request:
```
GET /api/convert?css=.box{float:left}
```

---

### 🚀 Running Locally

```bash
# Clone the repo
git clone https://github.com/alpipopa/rtlcss.git
cd rtlcss

# Install dependencies
pnpm install

# Start the frontend
pnpm --filter @workspace/rtlcss-web run dev

# Start the API server (separate terminal)
pnpm --filter @workspace/api-server run dev
```

> Requires **Node.js ≥ 18** and **pnpm ≥ 9**.

---

### 🗂️ Project Structure

```
rtlcss/
├── artifacts/
│   ├── rtlcss-web/          # React + Vite frontend
│   │   ├── src/
│   │   │   ├── pages/       # Playground, Options, Directives, About, Analysis
│   │   │   ├── components/  # EditorPane, VisualPreview, BatchConvert, …
│   │   │   ├── hooks/       # useRTLCSS, useOptions, useHistory, …
│   │   │   ├── lib/         # examples, directives, utils, analysis
│   │   │   └── workers/     # rtlcss.worker.ts (Web Worker)
│   │   └── ...
│   └── api-server/          # Express REST API
│       └── src/routes/convert.ts
└── ...
```

---

### 🔧 Tech Stack

- **React 18** + **TypeScript** + **Vite**
- **Tailwind CSS** + **shadcn/ui**
- **CodeMirror 6** (`@uiw/react-codemirror`)
- **RTLCSS 4.3.0** + **PostCSS**
- **Web Workers** for off-main-thread processing
- **Express** for the REST API
- **pnpm workspaces** (monorepo)

---

### 📄 License

MIT © [alpipopa](https://github.com/alpipopa)
