/**
 * Runs the user's own code in a Web Worker, so an endless loop cannot freeze
 * the page: the worker is terminated after a time limit.
 */

export interface RunResult {
  logs: string[];
  error?: string;
}

const JS_TIME_LIMIT_MS = 3000;
const PY_TIME_LIMIT_MS = 10000;
const PY_LOAD_LIMIT_MS = 60000;
const MAX_LINES = 200;
/** Pinned so a CDN update cannot change behaviour underneath us. */
const PYODIDE_URL = "https://cdn.jsdelivr.net/pyodide/v0.29.3/full/pyodide.js";

const JS_WORKER = `
const send = self.postMessage.bind(self);
const format = (value) => {
  if (typeof value === "string") return value;
  try {
    return JSON.stringify(value) ?? String(value);
  } catch {
    return String(value);
  }
};
let lines = 0;
for (const level of ["log", "info", "warn", "error"]) {
  console[level] = (...args) => {
    if (lines < ${MAX_LINES}) send({ type: "log", text: args.map(format).join(" ") });
    else if (lines === ${MAX_LINES}) send({ type: "log", text: "(output cut off after ${MAX_LINES} lines)" });
    lines++;
  };
}
send({ type: "ready" });
self.onmessage = async (event) => {
  try {
    const AsyncFunction = Object.getPrototypeOf(async function () {}).constructor;
    await new AsyncFunction(event.data)();
    send({ type: "done" });
  } catch (err) {
    send({ type: "error", text: err instanceof Error ? err.name + ": " + err.message : String(err) });
  }
};
`;

const PY_WORKER = `
importScripts(${JSON.stringify(PYODIDE_URL)});
let lines = 0;
const emit = (text) => {
  if (lines < ${MAX_LINES}) postMessage({ type: "log", text });
  else if (lines === ${MAX_LINES}) postMessage({ type: "log", text: "(output cut off after ${MAX_LINES} lines)" });
  lines++;
};
const ready = loadPyodide().then((py) => {
  py.setStdout({ batched: emit });
  py.setStderr({ batched: emit });
  postMessage({ type: "ready" });
  return py;
});
self.onmessage = async (event) => {
  const py = await ready;
  try {
    await py.runPythonAsync(event.data);
    postMessage({ type: "done" });
  } catch (err) {
    // drop Pyodide's own frames and keep the user's line plus the error itself
    const all = String((err && err.message) || err).trim().split("\\n");
    const text = all.filter((l, i) => i === all.length - 1 || l.includes('"<exec>"')).join("\\n").replace('File "<exec>", ', "");
    postMessage({ type: "error", text });
  }
};
`;

type WorkerMessage = { type: "log" | "ready" | "done" | "error"; text?: string };

function runInWorker(source: string, code: string, loadLimitMs: number, runLimitMs: number): Promise<RunResult> {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(new Blob([source], { type: "text/javascript" }));
    const worker = new Worker(url);
    const logs: string[] = [];
    let timer: ReturnType<typeof setTimeout>;

    const finish = (error?: string) => {
      clearTimeout(timer);
      worker.terminate();
      URL.revokeObjectURL(url);
      resolve({ logs, error });
    };

    timer = setTimeout(() => finish("Could not load the runtime. Check your connection and try again."), loadLimitMs);

    worker.onmessage = (event: MessageEvent<WorkerMessage>) => {
      const { type, text = "" } = event.data;
      if (type === "ready") {
        // The clock for the user's code starts only once the runtime has loaded.
        clearTimeout(timer);
        timer = setTimeout(
          () => finish(`Stopped after ${runLimitMs / 1000} seconds. Check for a loop that never ends.`),
          runLimitMs
        );
        worker.postMessage(code);
      } else if (type === "log") logs.push(text);
      else finish(type === "error" ? text : undefined);
    };
    worker.onerror = (event) => finish(event.message || "The runtime failed to start.");
  });
}

export const runJavaScript = (code: string) => runInWorker(JS_WORKER, code, 5000, JS_TIME_LIMIT_MS);
export const runPython = (code: string) => runInWorker(PY_WORKER, code, PY_LOAD_LIMIT_MS, PY_TIME_LIMIT_MS);
