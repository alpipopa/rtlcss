import { computeRTLReadiness } from "@/lib/rtlAnalysis";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface RTLReadinessPanelProps {
  css: string;
}

function getGradeColor(grade: string): string {
  if (grade === "A") return "text-green-500";
  if (grade === "B") return "text-blue-500";
  if (grade === "C") return "text-yellow-500";
  if (grade === "D") return "text-orange-500";
  return "text-red-500";
}

function getGradeBg(grade: string): string {
  if (grade === "A") return "bg-green-500/10 text-green-600 border-green-300";
  if (grade === "B") return "bg-blue-500/10 text-blue-600 border-blue-300";
  if (grade === "C") return "bg-yellow-500/10 text-yellow-600 border-yellow-300";
  if (grade === "D") return "bg-orange-500/10 text-orange-600 border-orange-300";
  return "bg-red-500/10 text-red-600 border-red-300";
}

function getArcDashArray(score: number, radius: number): string {
  const circumference = 2 * Math.PI * radius;
  const filled = (score / 100) * circumference;
  return filled + " " + circumference;
}

function getStrokeColor(score: number): string {
  if (score >= 90) return "#22c55e";
  if (score >= 80) return "#3b82f6";
  if (score >= 70) return "#eab308";
  if (score >= 60) return "#f97316";
  return "#ef4444";
}

export function RTLReadinessPanel({ css }: RTLReadinessPanelProps) {
  const result = computeRTLReadiness(css);
  const { score, grade, issues, stats } = result;

  const radius = 40;
  const cx = 56;
  const cy = 56;
  const strokeWidth = 8;
  const circumference = 2 * Math.PI * radius;
  const dashArray = getArcDashArray(score, radius);
  const strokeColor = getStrokeColor(score);

  return (
    <div className="p-4 space-y-6">
      {/* Score circle + grade */}
      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          <svg width="112" height="112" className="block">
            {/* Background track */}
            <circle
              cx={cx}
              cy={cy}
              r={radius}
              fill="none"
              stroke="currentColor"
              strokeOpacity={0.1}
              strokeWidth={strokeWidth}
            />
            {/* Score arc */}
            <circle
              cx={cx}
              cy={cy}
              r={radius}
              fill="none"
              stroke={strokeColor}
              strokeWidth={strokeWidth}
              strokeDasharray={dashArray}
              strokeDashoffset={circumference * 0.25}
              strokeLinecap="round"
              transform={"rotate(-90 " + cx + " " + cy + ")"}
            />
          </svg>
          {/* Score number */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-bold leading-none">{score}</span>
            <span className="text-xs text-muted-foreground">/100</span>
          </div>
        </div>

        {/* Grade badge */}
        <div className={cn("flex items-center gap-1.5 px-3 py-1 rounded-full border font-bold text-lg", getGradeBg(grade))}>
          <span>Grade:</span>
          <span className={cn("font-extrabold", getGradeColor(grade))}>{grade}</span>
        </div>
      </div>

      {/* Stat chips */}
      <div className="flex flex-wrap gap-3 justify-center">
        <div className="bg-muted/40 border rounded-lg px-3 py-2 text-center min-w-[90px]">
          <div className="text-xs text-muted-foreground">Total Props</div>
          <div className="font-semibold text-base">{stats.totalProperties}</div>
        </div>
        <div className="bg-muted/40 border rounded-lg px-3 py-2 text-center min-w-[90px]">
          <div className="text-xs text-muted-foreground">RTL Affected</div>
          <div className="font-semibold text-base">{stats.rtlAffected}</div>
        </div>
        <div className="bg-muted/40 border rounded-lg px-3 py-2 text-center min-w-[90px]">
          <div className="text-xs text-muted-foreground">Directives</div>
          <div className="font-semibold text-base">{stats.directives}</div>
        </div>
      </div>

      {/* Issues list */}
      <div className="space-y-2">
        <h3 className="font-semibold text-sm text-muted-foreground uppercase tracking-wide">
          Issues ({issues.length})
        </h3>
        {issues.length === 0 ? (
          <div className="text-center text-green-600 font-medium py-6 bg-green-50 dark:bg-green-950/20 rounded-lg border border-green-200 dark:border-green-800">
            No issues found!
          </div>
        ) : (
          <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
            {issues.map((issue, i) => (
              <div key={i} className="border rounded-lg p-3 bg-muted/20 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="secondary" className="text-xs font-mono">
                    {issue.type}
                  </Badge>
                  <span className="font-mono text-xs text-primary truncate max-w-[200px]">
                    {issue.selector}
                  </span>
                </div>
                <div className="font-mono text-xs text-muted-foreground">{issue.property}</div>
                <div className="text-xs text-foreground">{issue.suggestion}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
