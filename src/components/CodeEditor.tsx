"use client";

import { useCallback, useEffect, useRef } from "react";
import Editor, { OnMount } from "@monaco-editor/react";
import type * as Monaco from "monaco-editor";
import type { LineRange } from "@/src/data/lessons";

function isLineEditable(line: number, ranges: LineRange[]): boolean {
  return ranges.some((r) => line >= r.startLine && line <= r.endLine);
}

const LOCKED_CLASS = "lovevue-locked-line";

export type CodeEditorProps = {
  value: string;
  onChange: (value: string) => void;
  editableLineRanges: LineRange[];
  height?: string;
  /** `html` enables tag-aware highlighting for `<script>` / `<template>` (e.g. Vue SFC-style blocks). */
  language?: "javascript" | "html";
};

export function CodeEditor({
  value,
  onChange,
  editableLineRanges,
  height = "420px",
  language = "javascript",
}: CodeEditorProps) {
  const editorRef = useRef<Monaco.editor.IStandaloneCodeEditor | null>(null);
  const decosRef = useRef<string[]>([]);

  const applyDecorations = useCallback(
    (editor: Monaco.editor.IStandaloneCodeEditor, model: Monaco.editor.ITextModel) => {
      const monaco = (window as unknown as { monaco?: typeof Monaco }).monaco;
      if (!monaco) return;
      const ranges: Monaco.editor.IModelDeltaDecoration[] = [];
      const lineCount = model.getLineCount();
      for (let ln = 1; ln <= lineCount; ln++) {
        if (!isLineEditable(ln, editableLineRanges)) {
          ranges.push({
            range: new monaco.Range(ln, 1, ln, model.getLineMaxColumn(ln)),
            options: {
              isWholeLine: true,
              className: LOCKED_CLASS,
              marginClassName: LOCKED_CLASS,
            },
          });
        }
      }
      decosRef.current = editor.deltaDecorations(decosRef.current, ranges);
    },
    [editableLineRanges],
  );

  const handleMount: OnMount = (editor, monaco) => {
    (window as unknown as { monaco?: typeof Monaco }).monaco = monaco;
    editorRef.current = editor;
    const model = editor.getModel();
    if (model) applyDecorations(editor, model);

    editor.onDidChangeModelContent(() => {
      const m = editor.getModel();
      if (m) applyDecorations(editor, m);
    });
  };

  useEffect(() => {
    const ed = editorRef.current;
    const m = ed?.getModel();
    if (ed && m) applyDecorations(ed, m);
  }, [value, editableLineRanges, applyDecorations]);

  return (
    <>
      <Editor
        height={height}
        defaultLanguage={language}
        theme="light"
        value={value}
        onChange={(v) => onChange(v ?? "")}
        onMount={handleMount}
        options={{
          fontSize: 13,
          fontFamily: "var(--font-jetbrains), JetBrains Mono, monospace",
          minimap: { enabled: false },
          lineNumbers: "on",
          scrollBeyondLastLine: false,
          wordWrap: "on",
          readOnly: false,
          automaticLayout: true,
          tabSize: 2,
        }}
      />
    </>
  );
}
