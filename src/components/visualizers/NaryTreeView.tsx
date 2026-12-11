"use client";

import { motion } from "framer-motion";
import type { NaryNode, NaryVizState } from "@/lib/algorithms/naryTree";
import { cn } from "@/lib/utils";

const NODE_R = 18;
const LEVEL_H = 64;
const LEAF_GAP = 56;

interface Placed {
  node: NaryNode;
  x: number;
  y: number;
}

function layout(root: NaryNode) {
  const placed: Placed[] = [];
  const edges: { from: Placed; to: Placed }[] = [];
  let leaves = 0;
  let maxDepth = 0;

  function walk(node: NaryNode, depth: number): Placed {
    maxDepth = Math.max(maxDepth, depth);
    const children = node.children.map((child) => walk(child, depth + 1));
    const x = children.length
      ? (children[0].x + children[children.length - 1].x) / 2
      : leaves++ * LEAF_GAP + 36;
    const self = { node, x, y: depth * LEVEL_H + 30 };
    placed.push(self);
    for (const child of children) edges.push({ from: self, to: child });
    return self;
  }
  walk(root, 0);

  return {
    placed,
    edges,
    width: Math.max(leaves * LEAF_GAP + 24, 200),
    height: (maxDepth + 1) * LEVEL_H + 8,
  };
}

export default function NaryTreeView({ state }: { state: NaryVizState }) {
  const { root, current, pending, done, output } = state;
  const { placed, edges, width, height } = layout(root);

  return (
    <div className="w-full flex flex-col gap-3">
      <div className="w-full overflow-x-auto" role="img" aria-label="N-ary tree traversal">
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="mx-auto">
          {edges.map((e) => (
            <line
              key={`${e.from.node.id}-${e.to.node.id}`}
              x1={e.from.x}
              y1={e.from.y}
              x2={e.to.x}
              y2={e.to.y}
              stroke="var(--color-glass-border)"
              strokeWidth={2}
            />
          ))}
          {placed.map(({ node, x, y }) => {
            const isCurrent = current === node.id;
            const color = isCurrent
              ? "text-cyan"
              : done.includes(node.id)
                ? "text-violet"
                : pending.includes(node.id)
                  ? "text-amber"
                  : "text-text-muted";
            return (
              <motion.g key={node.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <circle
                  cx={x}
                  cy={y}
                  r={NODE_R}
                  className={color}
                  fill="currentColor"
                  fillOpacity={isCurrent ? 0.25 : 0.1}
                  stroke="currentColor"
                  strokeWidth={isCurrent ? 3 : 2}
                />
                <text
                  x={x}
                  y={y + 4}
                  textAnchor="middle"
                  className={cn("font-mono-data text-[12px] font-semibold", color)}
                  fill="currentColor"
                >
                  {node.value}
                </text>
              </motion.g>
            );
          })}
        </svg>
      </div>
      <div className="flex flex-wrap gap-3 text-[11px] font-mono-data">
        <span className="text-cyan">current</span>
        <span className="text-amber">waiting</span>
        <span className="text-violet">recorded</span>
      </div>
      <p className="text-xs font-mono-data text-text-muted">output: [{output.join(", ")}]</p>
    </div>
  );
}
