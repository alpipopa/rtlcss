import { autocompletion, type CompletionContext, type CompletionResult } from "@codemirror/autocomplete";
import type { Extension } from "@uiw/react-codemirror";

const RTL_COMPLETIONS = [
  { label: "/*rtl:ignore*/", detail: "ignore next rule" },
  { label: "/*rtl:begin:ignore*/", detail: "start ignore block" },
  { label: "/*rtl:end:ignore*/", detail: "end ignore block" },
  { label: "/*rtl:rename*/", detail: "rename rule" },
  { label: "/*rtl:freeze*/", detail: "freeze (no processing)" },
  { label: "/*rtl:raw:VALUE*/", detail: "raw replacement" },
  { label: "/*rtl:append:VALUE*/", detail: "append declaration" },
  { label: "/*rtl:prepend:VALUE*/", detail: "prepend declaration" },
];

function rtlCompletionSource(context: CompletionContext): CompletionResult | null {
  const textBefore = context.state.doc.sliceString(0, context.pos);
  const lastSlashStar = textBefore.lastIndexOf("/*");
  if (lastSlashStar === -1) return null;
  const textAfterTrigger = textBefore.slice(lastSlashStar);
  if (textAfterTrigger.includes("*/")) return null;

  return {
    from: lastSlashStar,
    options: RTL_COMPLETIONS.map((c) => ({
      label: c.label,
      detail: c.detail,
      type: "keyword",
    })),
    validFor: /^\/\*[^*]*$/,
  };
}

export function rtlDirectiveAutocomplete(): Extension {
  return autocompletion({
    override: [rtlCompletionSource],
  });
}
