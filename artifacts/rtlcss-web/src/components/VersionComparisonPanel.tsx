import { useMemo } from "react";
import rtlcssLib from "rtlcss";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";

interface VersionComparisonPanelProps {
  input: string;
}

interface ColumnConfig {
  label: string;
  opts: Record<string, unknown>;
  optBadges: string[];
}

const rtlcss = rtlcssLib as unknown as { process: (css: string, opts: object) => string };

const COLUMNS: ColumnConfig[] = [
  {
    label: "Strict",
    opts: { autoRename: true, clean: true },
    optBadges: ["autoRename: true", "clean: true"],
  },
  {
    label: "Default",
    opts: {},
    optBadges: ["default options"],
  },
  {
    label: "Lenient",
    opts: { autoRename: false, clean: false },
    optBadges: ["autoRename: false", "clean: false"],
  },
];

function processCSS(css: string, opts: Record<string, unknown>): string {
  if (!css.trim()) return "";
  try {
    return rtlcss.process(css, opts);
  } catch {
    return "/* Error processing CSS */";
  }
}

export function VersionComparisonPanel({ input }: VersionComparisonPanelProps) {
  const results = useMemo(
    () => COLUMNS.map((col) => processCSS(input, col.opts)),
    [input]
  );

  return (
    <div className="p-4 space-y-4">
      <p className="text-sm text-muted-foreground">
        Compare RTLCSS output with different option configurations side by side.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {COLUMNS.map((col, i) => (
          <div key={col.label} className="border rounded-lg overflow-hidden flex flex-col">
            {/* Column header */}
            <div className="bg-muted/40 px-3 py-2 border-b space-y-1.5">
              <div className="font-semibold text-sm">{col.label}</div>
              <div className="flex flex-wrap gap-1">
                {col.optBadges.map((badge) => (
                  <Badge key={badge} variant="outline" className="text-xs font-mono">
                    {badge}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Scrollable output */}
            <ScrollArea className="h-72">
              <pre className="p-3 text-xs font-mono whitespace-pre-wrap break-all text-foreground leading-relaxed">
                {results[i] || "/* No CSS output */"}
              </pre>
            </ScrollArea>
          </div>
        ))}
      </div>
    </div>
  );
}
