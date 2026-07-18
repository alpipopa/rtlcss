export interface RTLIssue {
  type: string;
  selector: string;
  property: string;
  suggestion: string;
}

export interface RTLReadinessResult {
  score: number;
  grade: "A" | "B" | "C" | "D" | "F";
  issues: RTLIssue[];
  stats: { totalProperties: number; rtlAffected: number; directives: number };
}

const DIRECTIONAL_PROPS = [
  "float",
  "text-align",
  "margin-left",
  "margin-right",
  "padding-left",
  "padding-right",
  "border-left",
  "border-right",
  "left",
  "right",
  "background-position",
];

const DIRECTIONAL_VALUES: Record<string, string[]> = {
  float: ["left", "right"],
  "text-align": ["left", "right"],
};

function isDirectionalValue(prop: string, value: string): boolean {
  const trimmed = value.trim().toLowerCase();
  if (DIRECTIONAL_VALUES[prop]) {
    return DIRECTIONAL_VALUES[prop].some((v) => trimmed.includes(v));
  }
  return true;
}

function getSuggestion(prop: string): string {
  const suggestions: Record<string, string> = {
    float: "Use /*rtl:ignore*/ or rely on RTLCSS auto-flip",
    "text-align": "Use /*rtl:ignore*/ to preserve or let RTLCSS flip",
    "margin-left": "Will be converted to margin-right by RTLCSS",
    "margin-right": "Will be converted to margin-left by RTLCSS",
    "padding-left": "Will be converted to padding-right by RTLCSS",
    "padding-right": "Will be converted to padding-left by RTLCSS",
    "border-left": "Will be converted to border-right by RTLCSS",
    "border-right": "Will be converted to border-left by RTLCSS",
    left: "Will be converted to right by RTLCSS",
    right: "Will be converted to left by RTLCSS",
    "background-position": "Use /*rtl:ignore*/ if position should stay fixed",
  };
  return suggestions[prop] ?? "Review for RTL compatibility";
}

function parseBlocks(css: string): Array<{ selector: string; body: string; index: number }> {
  const blocks: Array<{ selector: string; body: string; index: number }> = [];
  const re = /([^{}]+)\{([^}]*)\}/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(css)) !== null) {
    blocks.push({ selector: m[1].trim(), body: m[2], index: m.index });
  }
  return blocks;
}

function parseDeclarations(body: string): Array<{ prop: string; value: string }> {
  return body
    .split(";")
    .map((d) => d.trim())
    .filter(Boolean)
    .map((d) => {
      const colon = d.indexOf(":");
      if (colon === -1) return null;
      return { prop: d.slice(0, colon).trim().toLowerCase(), value: d.slice(colon + 1).trim() };
    })
    .filter((x): x is { prop: string; value: string } => x !== null);
}

export function computeRTLReadiness(css: string): RTLReadinessResult {
  const blocks = parseBlocks(css);
  const directives = (css.match(/\/\*rtl:/g) || []).length;

  let totalProperties = 0;
  let rtlAffected = 0;
  const issues: RTLIssue[] = [];

  for (const block of blocks) {
    const decls = parseDeclarations(block.body);
    totalProperties += decls.length;

    for (const decl of decls) {
      if (DIRECTIONAL_PROPS.includes(decl.prop) && isDirectionalValue(decl.prop, decl.value)) {
        rtlAffected++;

        // Check if there's a nearby rtl directive (within the block body)
        const hasNearbyDirective = block.body.includes("/*rtl:");
        if (!hasNearbyDirective) {
          issues.push({
            type: "directional",
            selector: block.selector,
            property: decl.prop + ": " + decl.value,
            suggestion: getSuggestion(decl.prop),
          });
        }
      }
    }
  }

  const penalty = issues.length * 5;
  const score = Math.max(0, Math.min(100, 100 - penalty));

  let grade: "A" | "B" | "C" | "D" | "F";
  if (score >= 90) grade = "A";
  else if (score >= 80) grade = "B";
  else if (score >= 70) grade = "C";
  else if (score >= 60) grade = "D";
  else grade = "F";

  return { score, grade, issues, stats: { totalProperties, rtlAffected, directives } };
}

export interface SelectorChange {
  selector: string;
  inputDeclarations: string[];
  outputDeclarations: string[];
  changedProperties: string[];
}

export function analyzeSelectorChanges(input: string, output: string): SelectorChange[] {
  const inputBlocks = parseBlocks(input);
  const outputBlocks = parseBlocks(output);

  const outputMap = new Map<string, Array<{ prop: string; value: string }>>();
  for (const block of outputBlocks) {
    outputMap.set(block.selector, parseDeclarations(block.body));
  }

  const changes: SelectorChange[] = [];

  for (const block of inputBlocks) {
    const inDecls = parseDeclarations(block.body);
    const outDecls = outputMap.get(block.selector);
    if (!outDecls) continue;

    const inMap = new Map(inDecls.map((d) => [d.prop, d.value]));
    const outMap = new Map(outDecls.map((d) => [d.prop, d.value]));

    const changedProperties: string[] = [];
    for (const [prop, inVal] of inMap) {
      const outVal = outMap.get(prop);
      if (outVal !== undefined && outVal !== inVal) {
        changedProperties.push(prop);
      }
    }
    // Also check for props that appear in output but not input (e.g. renamed)
    for (const [prop, outVal] of outMap) {
      if (!inMap.has(prop)) {
        changedProperties.push(prop);
      }
    }

    if (changedProperties.length > 0) {
      changes.push({
        selector: block.selector,
        inputDeclarations: inDecls.map((d) => d.prop + ": " + d.value),
        outputDeclarations: outDecls.map((d) => d.prop + ": " + d.value),
        changedProperties: [...new Set(changedProperties)],
      });
    }
  }

  return changes;
}
