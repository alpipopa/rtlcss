import { useState, useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RTLReadinessPanel } from "@/components/RTLReadinessPanel";
import { SelectorAnalysisPanel } from "@/components/SelectorAnalysisPanel";
import { VersionComparisonPanel } from "@/components/VersionComparisonPanel";
import { BarChart2, GitCompare, Layers } from "lucide-react";

interface AnalysisState {
  input: string;
  output: string;
}

export default function Analysis() {
  const [state, setState] = useState<AnalysisState>({ input: "", output: "" });

  useEffect(() => {
    function handleUpdate(e: Event) {
      const evt = e as CustomEvent<{ input: string; output: string }>;
      setState({ input: evt.detail.input, output: evt.detail.output });
    }
    window.addEventListener("rtlcss-analysis-update", handleUpdate);
    return () => {
      window.removeEventListener("rtlcss-analysis-update", handleUpdate);
    };
  }, []);

  const hasCSS = state.input.trim().length > 0;

  if (!hasCSS) {
    return (
      <div className="flex flex-col items-center justify-center h-full min-h-[60vh] p-6 text-center space-y-3">
        <Layers size={48} className="text-muted-foreground/40" />
        <p className="text-muted-foreground text-lg max-w-md">
          Open the Playground tab, type some CSS, and the analysis updates here automatically.
        </p>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 space-y-4 min-h-full">
      <Tabs defaultValue="readiness">
        <TabsList className="mb-4">
          <TabsTrigger value="readiness" className="flex items-center gap-1.5">
            <BarChart2 size={14} />
            Readiness Score
          </TabsTrigger>
          <TabsTrigger value="selectors" className="flex items-center gap-1.5">
            <GitCompare size={14} />
            Selector Analysis
          </TabsTrigger>
          <TabsTrigger value="versions" className="flex items-center gap-1.5">
            <Layers size={14} />
            Version Comparison
          </TabsTrigger>
        </TabsList>

        <TabsContent value="readiness">
          <RTLReadinessPanel css={state.input} />
        </TabsContent>

        <TabsContent value="selectors">
          <SelectorAnalysisPanel input={state.input} output={state.output} />
        </TabsContent>

        <TabsContent value="versions">
          <VersionComparisonPanel input={state.input} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
