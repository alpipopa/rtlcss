import { Link, useLocation } from 'wouter';
import { Moon, Sun, Settings, BookOpen, Info, Code2, Github, Languages, BarChart2 } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/hooks/useLanguage';
import { useHistory } from '@/hooks/useHistory';
import { ShortcutsDialog } from '@/components/ShortcutsDialog';
import { HistorySheet } from '@/components/HistorySheet';

export function Navbar() {
  const [location] = useLocation();
  const { theme, toggleTheme } = useTheme();
  const { lang, setLang, t } = useLanguage();
  const { history, clearHistory } = useHistory();

  const tabs = [
    { href: '/', label: t('Playground'), icon: Code2 },
    { href: '/options', label: t('Options'), icon: Settings },
    { href: '/directives', label: t('Directives'), icon: BookOpen },
    { href: '/about', label: t('About'), icon: Info },
    { href: '/analysis', label: 'Analysis', icon: BarChart2 },
  ];

  return (
    <nav className="flex items-center justify-between px-4 h-14 border-b border-border bg-card text-card-foreground shrink-0 z-10">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="bg-primary text-primary-foreground p-1 rounded-md">
            <Code2 size={20} className="font-bold" />
          </div>
          <span className="font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/80 hidden sm:inline">
            RTLCSS
          </span>
        </div>
        
        <div className="flex items-center gap-1 hidden md:flex">
          {tabs.map((tab) => {
            const isActive = location === tab.href;
            const Icon = tab.icon;
            return (
              <Link key={tab.href} href={tab.href} className="outline-none">
                <Button
                  variant={isActive ? 'secondary' : 'ghost'}
                  size="sm"
                  className={cn(
                    "h-9 px-3 gap-2",
                    isActive ? "font-medium" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <Icon size={16} />
                  {tab.label}
                </Button>
              </Link>
            );
          })}
        </div>
      </div>

      <div className="flex items-center gap-1 sm:gap-2">
        {location === '/' && (
          <>
            <ShortcutsDialog />
            <HistorySheet 
              history={history} 
              onClear={clearHistory} 
              onRestore={(css) => window.dispatchEvent(new CustomEvent('restore-history', { detail: css }))}
            />
            <div className="w-px h-5 bg-border mx-1" />
          </>
        )}

        <Button 
          variant="ghost" 
          size="sm" 
          className="h-9 px-2 text-muted-foreground hover:text-foreground gap-1.5 font-medium"
          onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
        >
          <Languages size={18} />
          <span>{lang.toUpperCase()}</span>
        </Button>

        <a 
          href="https://github.com/MohammadYounes/rtlcss" 
          target="_blank" 
          rel="noopener noreferrer"
          className="outline-none hidden sm:inline-flex"
        >
          <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground h-9 w-9">
            <Github size={18} />
            <span className="sr-only">GitHub</span>
          </Button>
        </a>
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleTheme}
          className="text-muted-foreground hover:text-foreground h-9 w-9"
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          <span className="sr-only">Toggle theme</span>
        </Button>
      </div>
    </nav>
  );
}
