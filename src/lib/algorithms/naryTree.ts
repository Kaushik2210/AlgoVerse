import type { StepSequence } from "./types";

export interface NaryNode {
  id: string;
  value: number;
  children: NaryNode[];
}

export interface NaryVizState {
  root: NaryNode;
  current?: string;
  /** node ids waiting in the queue or on the recursion stack */
  pending: string[];
  /** node ids already written to the output */
  done: string[];
  output: number[];
}

export type NaryOp = "preorder" | "postorder" | "levelOrder";

const node = (value: number, children: NaryNode[] = []): NaryNode => ({ id: `n${value}`, value, children });

export const NARY_DEMO_TREE: NaryNode = node(1, [
  node(3, [node(5), node(6)]),
  node(2),
  node(4, [node(7, [node(8)])]),
]);

export function narySteps(root: NaryNode, op: NaryOp): StepSequence<NaryVizState> {
  const steps: StepSequence<NaryVizState> = [];
  const pending: string[] = [];
  const done: string[] = [];
  const output: number[] = [];

  const push = (narration: string, highlightedLine: number, current?: string) =>
    steps.push({
      state: { root, current, pending: [...pending], done: [...done], output: [...output] },
      narration,
      highlightedLine,
      stats: { visited: output.length },
    });

  const emit = (n: NaryNode) => {
    output.push(n.value);
    done.push(n.id);
  };

  if (op === "levelOrder") {
    const queue: NaryNode[] = [root];
    pending.push(root.id);
    push("Start with the root in the queue.", 2);
    while (queue.length) {
      const n = queue.shift() as NaryNode;
      pending.splice(pending.indexOf(n.id), 1);
      emit(n);
      push(`Take ${n.value} from the front of the queue and record it.`, 6, n.id);
      if (n.children.length) {
        for (const child of n.children) {
          queue.push(child);
          pending.push(child.id);
        }
        push(`Add the ${n.children.length} children of ${n.value} to the back of the queue.`, 7, n.id);
      }
    }
    push(`Level-order traversal complete: ${output.join(", ")}.`, 9);
    return steps;
  }

  const pre = op === "preorder";
  const walk = (n: NaryNode) => {
    pending.push(n.id);
    if (pre) {
      emit(n);
      push(`Visit ${n.value} before any of its children.`, 3, n.id);
    } else {
      push(`Enter ${n.value}. Its children come first.`, 3, n.id);
    }
    for (const child of n.children) walk(child);
    pending.pop();
    if (!pre) {
      emit(n);
      push(`All children of ${n.value} are finished, so record ${n.value}.`, 4, n.id);
    }
  };
  walk(root);
  push(`${pre ? "Preorder" : "Postorder"} traversal complete: ${output.join(", ")}.`, 7);
  return steps;
}

export const NARY_CODE: Record<NaryOp, string> = {
  preorder: `function preorder(root, out = []) {
  if (!root) return out;
  out.push(root.value);
  for (const child of root.children) {
    preorder(child, out);
  }
  return out;
}`,
  postorder: `function postorder(root, out = []) {
  if (!root) return out;
  for (const child of root.children) postorder(child, out);
  out.push(root.value);
  return out;
}`,
  levelOrder: `function levelOrder(root) {
  const queue = root ? [root] : [];
  const out = [];
  while (queue.length) {
    const node = queue.shift();
    out.push(node.value);
    queue.push(...node.children);
  }
  return out;
}`,
};
