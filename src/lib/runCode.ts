/**
 * Runs the user's own JavaScript in a Web Worker, so an endless loop cannot
 * freeze the page: the worker is terminated after a time limit.
 */

export interface RunResult {
  logs: string[];
  error?: string;
}

const TIME_LIMIT_MS = 3000;
const MAX_LINES = 200;

const WORKER_SOURCE = `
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

export function runJavaScript(code: string): Promise<RunResult> {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(new Blob([WORKER_SOURCE], { type: "text/javascript" }));
    const worker = new Worker(url);
    const logs: string[] = [];

    const finish = (error?: string) => {
      clearTimeout(timer);
      worker.terminate();
      URL.revokeObjectURL(url);
      resolve({ logs, error });
    };

    const timer = setTimeout(
      () => finish(`Stopped after ${TIME_LIMIT_MS / 1000} seconds. Check for a loop that never ends.`),
      TIME_LIMIT_MS
    );

    worker.onmessage = (event: MessageEvent<{ type: "log" | "done" | "error"; text?: string }>) => {
      const { type, text = "" } = event.data;
      if (type === "log") logs.push(text);
      else finish(type === "error" ? text : undefined);
    };
    worker.onerror = (event) => finish(event.message);
    worker.postMessage(code);
  });
}
