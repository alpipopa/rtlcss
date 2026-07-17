import { diffLines, Change } from 'diff';
import { useTheme } from '@/hooks/useTheme';
import { cn } from '@/lib/utils';

interface DiffViewerProps {
  input: string;
  output: string;
}

export function DiffViewer({ input, output }: DiffViewerProps) {
  const { theme } = useTheme();
  const diffs = diffLines(input, output);

  return (
    <div className="flex flex-col h-full bg-background border border-border rounded-md overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 border-b border-border bg-muted/30 shrink-0">
        <span className="text-sm font-medium text-foreground">Diff View</span>
      </div>
      <div className="flex-1 overflow-auto p-4 font-mono text-sm whitespace-pre">
        {diffs.map((part: Change, index: number) => {
          let className = "text-foreground";
          let bgClass = "";
          
          if (part.added) {
            className = "text-green-700 dark:text-green-400";
            bgClass = "bg-green-100/50 dark:bg-green-900/20";
          } else if (part.removed) {
            className = "text-red-700 dark:text-red-400";
            bgClass = "bg-red-100/50 dark:bg-red-900/20";
          }

          return (
            <span key={index} className={cn("block px-1", className, bgClass)}>
              {part.value}
            </span>
          );
        })}
      </div>
    </div>
  );
}
