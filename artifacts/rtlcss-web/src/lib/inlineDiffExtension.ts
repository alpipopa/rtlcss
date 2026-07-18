import { diffLines } from "diff";
import { StateEffect, StateField, RangeSetBuilder } from "@uiw/react-codemirror";
import { Decoration, EditorView } from "@uiw/react-codemirror";
import type { DecorationSet, Extension } from "@uiw/react-codemirror";

export const setDiffEffect = StateEffect.define<string>();

const addedLineMark = Decoration.line({ class: "cm-diff-added" });

export const inlineDiffField = StateField.define<DecorationSet>({
  create() {
    return Decoration.none;
  },
  update(decorations, tr) {
    decorations = decorations.map(tr.changes);
    for (const effect of tr.effects) {
      if (effect.is(setDiffEffect)) {
        const originalCSS: string = effect.value;
        const currentCSS = tr.state.doc.toString();
        const changes = diffLines(originalCSS, currentCSS);
        const builder = new RangeSetBuilder<typeof addedLineMark>();
        let lineIndex = 1;
        for (const part of changes) {
          const lineCount = part.count ?? (part.value.split("\n").filter((_, i, arr) => i < arr.length - 1 || part.value.endsWith("\n")).length);
          if (part.added) {
            for (let i = 0; i < lineCount; i++) {
              const lineNum = lineIndex + i;
              if (lineNum <= tr.state.doc.lines) {
                const line = tr.state.doc.line(lineNum);
                builder.add(line.from, line.from, addedLineMark);
              }
            }
            lineIndex += lineCount;
          } else if (part.removed) {
            // removed lines don't advance the current doc line index
          } else {
            lineIndex += lineCount;
          }
        }
        decorations = builder.finish();
      }
    }
    return decorations;
  },
  provide(field) {
    return EditorView.decorations.from(field);
  },
});

export const inlineDiffTheme = EditorView.baseTheme({
  ".cm-diff-added": {
    backgroundColor: "#22c55e20",
  },
});

export function inlineDiffExtension(): Extension[] {
  return [inlineDiffField, inlineDiffTheme];
}
