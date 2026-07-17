import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Lang = 'en' | 'ar';

interface LanguageContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (key: string) => string;
}

const translations: Record<Lang, Record<string, string>> = {
  en: {
    Playground: 'Playground',
    Options: 'Options',
    Directives: 'Directives',
    About: 'About',
    'LTR Input': 'LTR Input',
    'RTL Output': 'RTL Output',
    'Copy Output': 'Copy Output',
    Download: 'Download',
    Clear: 'Clear',
    Swap: 'Swap',
    Share: 'Share',
    Examples: 'Examples',
    History: 'History',
    'Import URL': 'Import URL',
    Upload: 'Upload',
    Shortcuts: 'Shortcuts',
    Code: 'Code',
    Ready: 'Ready',
    Input: 'Input',
    Output: 'Output',
    lines: 'lines',
    chars: 'chars',
    Diff: 'Diff',
    Preview: 'Preview',
    Editor: 'Editor',
    Format: 'Format',
    Minify: 'Minify',
    Presets: 'Presets',
    Stats: 'Stats',
  },
  ar: {
    Playground: 'ساحة التجربة',
    Options: 'خيارات',
    Directives: 'توجيهات',
    About: 'حول',
    'LTR Input': 'مدخلات LTR',
    'RTL Output': 'مخرجات RTL',
    'Copy Output': 'نسخ المخرجات',
    Download: 'تحميل',
    Clear: 'مسح',
    Swap: 'تبديل',
    Share: 'مشاركة',
    Examples: 'أمثلة',
    History: 'السجل',
    'Import URL': 'استيراد رابط',
    Upload: 'رفع',
    Shortcuts: 'اختصارات',
    Code: 'كود',
    Ready: 'جاهز',
    Input: 'المدخلات',
    Output: 'المخرجات',
    lines: 'أسطر',
    chars: 'حروف',
    Diff: 'الفروق',
    Preview: 'معاينة',
    Editor: 'محرر',
    Format: 'تنسيق',
    Minify: 'تصغير',
    Presets: 'إعدادات مسبقة',
    Stats: 'إحصائيات',
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => {
    return (localStorage.getItem('rtlcss_lang') as Lang) || 'en';
  });

  useEffect(() => {
    localStorage.setItem('rtlcss_lang', lang);
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  const t = (key: string) => translations[lang][key] || key;

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
