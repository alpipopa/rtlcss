import { Link, useLocation } from 'wouter';
import { Moon, Sun, Settings, BookOpen, Info, Code2, Github } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function Navbar() {
  const [location] = useLocation();
  const { theme, toggleTheme } = useTheme();

  const tabs = [
    { href: '/', label: 'Playground', icon: Code2 },
    { href: '/options', label: 'Options', icon: Settings },
    { href: '/directives', label: 'Directives', icon: BookOpen },
    { href: '/about', label: 'About', icon: Info },
  ];

  return (
    <nav className="flex items-center justify-between px-4 h-14 border-b border-border bg-card text-card-foreground shrink-0 z-10">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <div className="bg-primary text-primary-foreground p-1 rounded-md">
            <Code2 size={20} className="font-bold" />
          </div>
          <span className="font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/80">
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

      <div className="flex items-center gap-2">
        <a 
          href="https://github.com/MohammadYounes/rtlcss" 
          target="_blank" 
          rel="noopener noreferrer"
          className="outline-none"
        >
          <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
            <Github size={18} />
            <span className="sr-only">GitHub</span>
          </Button>
        </a>
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleTheme}
          className="text-muted-foreground hover:text-foreground"
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          <span className="sr-only">Toggle theme</span>
        </Button>
      </div>
    </nav>
  );
}
