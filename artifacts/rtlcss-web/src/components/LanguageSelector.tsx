import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import * as sass from "sass";

export interface LanguageSelectorProps {
  language: "css" | "scss";
  onChange: (lang: "css" | "scss") => void;
}

export function compileToCSS(input: string, lang: "css" | "scss"): string {
  if (lang === "css") return input;
  try {
    return sass.compileString(input).css;
  } catch {
    return input;
  }
}

export function LanguageSelector({ language, onChange }: LanguageSelectorProps) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center border border-border rounded-md overflow-hidden">
        <button
          type="button"
          onClick={() => onChange("css")}
          className={cn(
            "px-2 py-1 text-xs font-medium transition-colors",
            language === "css"
              ? "bg-primary text-primary-foreground"
              : "bg-background text-muted-foreground hover:bg-muted"
          )}
        >
          CSS
        </button>
        <button
          type="button"
          onClick={() => onChange("scss")}
          className={cn(
            "px-2 py-1 text-xs font-medium transition-colors border-l border-border",
            language === "scss"
              ? "bg-primary text-primary-foreground"
              : "bg-background text-muted-foreground hover:bg-muted"
          )}
        >
          SCSS
        </button>
      </div>
      {language === "scss" && (
        <Badge variant="secondary" className="text-xs bg-orange-500/20 text-orange-600 border-orange-500/30">
          SCSS
        </Badge>
      )}
    </div>
  );
}
