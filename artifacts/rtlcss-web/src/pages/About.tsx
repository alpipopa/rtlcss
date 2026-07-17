import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Github, Globe, Terminal, FileCode, CheckCircle2 } from 'lucide-react';

export default function About() {
  return (
    <div className="max-w-3xl mx-auto p-6 lg:p-8 py-12 pb-20 space-y-12">
      <div className="text-center space-y-4">
        <div className="w-20 h-20 bg-primary/10 rounded-2xl mx-auto flex items-center justify-center mb-6">
          <Terminal size={40} className="text-primary" />
        </div>
        <h1 className="text-4xl font-bold tracking-tight">RTLCSS Web Playground</h1>
        <p className="text-xl text-muted-foreground max-w-xl mx-auto">
          The definitive tool for evaluating and testing left-to-right to right-to-left CSS conversions.
        </p>
      </div>

      <Card className="border-muted-foreground/20 overflow-hidden">
        <CardContent className="p-8 space-y-6">
          <h2 className="text-2xl font-semibold flex items-center gap-2">
            <FileCode className="text-primary" />
            What is RTLCSS?
          </h2>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              <strong className="text-foreground">RTLCSS</strong> is a framework for converting Left-To-Right (LTR) Cascading Style Sheets (CSS) to Right-To-Left (RTL).
            </p>
            <p>
              It parses your CSS, looks for directional properties (like <code className="text-foreground bg-muted px-1 py-0.5 rounded">float: left</code>, <code className="text-foreground bg-muted px-1 py-0.5 rounded">padding-left</code>), 
              and creates a mirror image suitable for RTL languages like Arabic, Hebrew, and Persian.
            </p>
            <p>
              This playground brings the power of the RTLCSS Node.js CLI into your browser. 
              It is built for developers who need to quickly test directives, configure build settings, 
              or debug specific RTL layout issues without running a local build step.
            </p>
          </div>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardContent className="p-6 space-y-4">
            <h3 className="font-semibold text-lg">Tech Stack</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-muted-foreground">
                <CheckCircle2 size={16} className="text-primary" /> Core: rtlcss v4.3.0
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <CheckCircle2 size={16} className="text-primary" /> Parser: PostCSS 8
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <CheckCircle2 size={16} className="text-primary" /> Editor: CodeMirror 6
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <CheckCircle2 size={16} className="text-primary" /> UI: React + Tailwind CSS
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 space-y-4">
            <h3 className="font-semibold text-lg">Links & Resources</h3>
            <div className="flex flex-col gap-3">
              <a href="https://rtlcss.com/" target="_blank" rel="noopener noreferrer" className="outline-none">
                <Button variant="outline" className="w-full justify-start gap-2 h-12">
                  <Globe size={18} /> Official Website
                </Button>
              </a>
              <a href="https://github.com/MohammadYounes/rtlcss" target="_blank" rel="noopener noreferrer" className="outline-none">
                <Button variant="outline" className="w-full justify-start gap-2 h-12">
                  <Github size={18} /> RTLCSS GitHub
                </Button>
              </a>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="text-center text-sm text-muted-foreground pt-8 border-t border-border">
        <p>Licensed under MIT. Data is processed locally in your browser.</p>
      </div>
    </div>
  );
}
