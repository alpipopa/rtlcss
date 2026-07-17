import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { useLanguage } from '@/hooks/useLanguage';

interface StatsPanelProps {
  input: string;
  output: string;
  transformTime: number;
}

export function StatsPanel({ input, output, transformTime }: StatsPanelProps) {
  const { t } = useLanguage();
  
  // Basic heuristic parsing for stats
  const rulesCount = (input.match(/\{/g) || []).length;
  const inputBytes = new Blob([input]).size;
  const outputBytes = new Blob([output]).size;
  const rtlDirectives = (input.match(/\/\*rtl:/g) || []).length;

  const propertyMatches: string[] = input.match(/(margin|padding|float|text-align|border|left|right|clear)[^:]*:/g) ?? [];
  const propCounts: Record<string, number> = {};
  propertyMatches.forEach((p: string) => {
    const name = p.replace(':', '').trim();
    propCounts[name] = (propCounts[name] || 0) + 1;
  });

  const chartData = Object.entries(propCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([name, count]) => ({ name, count }));

  const formatBytes = (bytes: number) => {
    if (bytes < 1024) return bytes + ' B';
    return (bytes / 1024).toFixed(1) + ' KB';
  };

  return (
    <div className="bg-card border-t p-4 flex flex-col md:flex-row gap-6 text-sm">
      <div className="flex-1 grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-muted/30 p-3 rounded-lg border">
          <div className="text-muted-foreground text-xs mb-1">Total Rules</div>
          <div className="font-semibold text-lg">{rulesCount}</div>
        </div>
        <div className="bg-muted/30 p-3 rounded-lg border">
          <div className="text-muted-foreground text-xs mb-1">Size Diff</div>
          <div className="font-semibold text-lg">{formatBytes(inputBytes)} &rarr; {formatBytes(outputBytes)}</div>
        </div>
        <div className="bg-muted/30 p-3 rounded-lg border">
          <div className="text-muted-foreground text-xs mb-1">Directives Used</div>
          <div className="font-semibold text-lg">{rtlDirectives}</div>
        </div>
        <div className="bg-muted/30 p-3 rounded-lg border">
          <div className="text-muted-foreground text-xs mb-1">Transform Time</div>
          <div className="font-semibold text-lg text-primary">{transformTime}ms</div>
        </div>
      </div>
      
      {chartData.length > 0 && (
        <div className="w-full md:w-64 h-24 shrink-0">
          <div className="text-xs text-muted-foreground mb-1 text-center">Top Properties</div>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="currentColor" strokeOpacity={0.1} />
              <XAxis dataKey="name" tick={{ fontSize: 10 }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 10 }} tickLine={false} axisLine={false} />
              <Tooltip 
                cursor={{ fill: 'var(--color-muted)' }}
                contentStyle={{ borderRadius: '8px', border: '1px solid var(--color-border)', fontSize: '12px' }} 
              />
              <Bar dataKey="count" fill="var(--color-primary)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
