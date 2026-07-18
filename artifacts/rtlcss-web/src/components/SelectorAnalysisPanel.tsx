import { useState } from "react";
import { analyzeSelectorChanges } from "@/lib/rtlAnalysis";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";

interface SelectorAnalysisPanelProps {
  input: string;
  output: string;
}

function getDiffValue(
  selector: string,
  prop: string,
  inputDeclarations: string[],
  outputDeclarations: string[]
): { before: string; after: string } {
  const findVal = (decls: string[], p: string): string => {
    const found = decls.find((d) => d.startsWith(p + ":"));
    return found ? found.slice(p.length + 1).trim() : "";
  };
  return {
    before: findVal(inputDeclarations, prop),
    after: findVal(outputDeclarations, prop),
  };
}

function arrowText(): string {
  return "→";
}

export function SelectorAnalysisPanel({ input, output }: SelectorAnalysisPanelProps) {
  const [search, setSearch] = useState("");

  const changes = analyzeSelectorChanges(input, output);
  const filtered = search.trim()
    ? changes.filter((c) => c.selector.toLowerCase().includes(search.toLowerCase()))
    : changes;

  return (
    <div className="p-4 space-y-4">
      {/* Header count */}
      <div className="flex items-center gap-2">
        <Badge variant="secondary" className="text-sm">
          {changes.length} selectors changed
        </Badge>
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
        <Input
          className="pl-8 h-8 text-sm"
          placeholder="Filter selectors..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* List */}
      {filtered.length === 0 ? (
        <div className="text-center text-muted-foreground py-8 bg-muted/20 rounded-lg border">
          {changes.length === 0 ? "No changes detected" : "No selectors match your filter"}
        </div>
      ) : (
        <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1">
          {filtered.map((change, i) => (
            <div key={i} className="border rounded-lg p-3 bg-muted/10 space-y-2">
              {/* Selector name */}
              <div className="font-mono text-sm text-primary font-semibold truncate">
                {change.selector}
              </div>

              {/* Changed properties */}
              <div className="flex flex-wrap gap-1">
                {change.changedProperties.map((prop) => (
                  <Badge key={prop} variant="outline" className="text-xs font-mono">
                    {prop}
                  </Badge>
                ))}
              </div>

              {/* Before → After for each changed property */}
              <div className="space-y-1">
                {change.changedProperties.map((prop) => {
                  const diff = getDiffValue(
                    change.selector,
                    prop,
                    change.inputDeclarations,
                    change.outputDeclarations
                  );
                  return (
                    <div key={prop} className="flex items-center gap-2 text-xs font-mono flex-wrap">
                      <span className="text-muted-foreground">{prop}:</span>
                      <span className="bg-red-100 dark:bg-red-950/40 text-red-700 dark:text-red-400 px-1 rounded">
                        {diff.before || "—"}
                      </span>
                      <span className="text-muted-foreground">{arrowText()}</span>
                      <span className="bg-green-100 dark:bg-green-950/40 text-green-700 dark:text-green-400 px-1 rounded">
                        {diff.after || "—"}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
