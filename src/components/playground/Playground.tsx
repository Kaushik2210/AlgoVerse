"use client";

import { useState } from "react";
import Editor from "@monaco-editor/react";
import { Play, RotateCcw } from "lucide-react";
import GlassCard from "@/components/ui/GlassCard";
import Button from "@/components/ui/Button";
import { PLAYGROUND_EXAMPLES } from "@/data/playground-examples";
import { runJavaScript, type RunResult } from "@/lib/runCode";
import { useThemeStore } from "@/lib/store/theme";

export default function Playground() {
  const theme = useThemeStore((s) => s.theme);
  const [exampleId, setExampleId] = useState(PLAYGROUND_EXAMPLES[0].id);
  /** Edits are kept per example, so switching back and forth loses nothing. */
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [result, setResult] = useState<RunResult | null>(null);
  const [running, setRunning] = useState(false);

  const example = PLAYGROUND_EXAMPLES.find((e) => e.id === exampleId) ?? PLAYGROUND_EXAMPLES[0];
  const code = drafts[example.id] ?? example.code;

  const run = async () => {
    setRunning(true);
    setResult(await runJavaScript(code));
    setRunning(false);
  };

  const reset = () => {
    setDrafts((d) => ({ ...d, [example.id]: example.code }));
    setResult(null);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center gap-3">
        <label className="flex items-center gap-2 text-sm font-mono-data">
          Example
          <select
            value={exampleId}
            onChange={(e) => {
              setExampleId(e.target.value);
              setResult(null);
            }}
            className="glass min-h-11 rounded-lg px-3 text-sm"
          >
            {PLAYGROUND_EXAMPLES.map((e) => (
              <option key={e.id} value={e.id} className="bg-void text-foreground">
                {e.title}
              </option>
            ))}
          </select>
        </label>
        <Button className="min-h-11" onClick={run} disabled={running}>
          <Play size={15} aria-hidden /> {running ? "Running" : "Run"}
        </Button>
        <Button variant="ghost" className="min-h-11" onClick={reset}>
          <RotateCcw size={15} aria-hidden /> Reset
        </Button>
      </div>

      <GlassCard className="!p-2">
        <Editor
          height="420px"
          language="javascript"
          path={`${example.id}.js`}
          value={code}
          theme={theme === "dark" ? "vs-dark" : "light"}
          loading={<p className="text-sm font-mono-data text-text-muted">Loading editor…</p>}
          onChange={(value) => setDrafts((d) => ({ ...d, [example.id]: value ?? "" }))}
          options={{
            minimap: { enabled: false },
            fontSize: 14,
            scrollBeyondLastLine: false,
            automaticLayout: true,
            tabSize: 2,
            ariaLabel: "JavaScript editor. Press Control M to let Tab move focus out of the editor.",
          }}
        />
      </GlassCard>
      <p className="text-xs text-text-muted">
        Press Ctrl+M (Ctrl+Shift+M on macOS) to let the Tab key leave the editor.
      </p>

      <GlassCard className="!py-3 !px-4">
        <h2 className="mb-2 text-xs font-mono-data uppercase tracking-wide text-text-muted">Output</h2>
        <div aria-live="polite">
          {!result && <p className="text-sm text-text-muted">Press Run to execute your code.</p>}
          {result && (
            <pre className="max-h-72 overflow-auto whitespace-pre-wrap break-words text-sm font-mono-data">
              {result.logs.join("\n")}
              {result.error && <span className="block text-red-400">{result.error}</span>}
              {!result.error && result.logs.length === 0 && "Finished with no output. Use console.log to print values."}
            </pre>
          )}
        </div>
      </GlassCard>
    </div>
  );
}
