"use client";

import type { GridVizState } from "@/lib/algorithms/patterns";
import { cn } from "@/lib/utils";

export default function GridView({ state }: { state: GridVizState }) {
  const { grid, labels, active } = state;

  return (
    <div className="w-full flex flex-col items-center gap-3">
      <div
        className="grid gap-1.5"
        style={{ gridTemplateColumns: `repeat(${grid[0].length}, 2.75rem)` }}
        role="img"
        aria-label={`Grid with ${Math.max(0, ...labels.flat())} islands found so far`}
      >
        {grid.map((row, r) =>
          row.map((land, c) => {
            const isActive = active?.[0] === r && active?.[1] === c;
            const island = labels[r][c];
            return (
              <div
                key={`${r}-${c}`}
                className={cn(
                  "h-11 rounded-md border-2 flex items-center justify-center font-mono-data text-xs font-semibold",
                  isActive
                    ? "bg-cyan/20 border-cyan text-cyan glow-cyan"
                    : island
                      ? "bg-violet/15 border-violet/60 text-violet"
                      : land
                        ? "bg-amber/15 border-amber/70 text-amber"
                        : "bg-white/5 border-glass-border-token text-text-muted"
                )}
              >
                {island || land}
              </div>
            );
          })
        )}
      </div>
      <p className="text-[11px] font-mono-data text-text-muted text-center">
        amber 1 = unvisited land · violet = island number · 0 = water
      </p>
    </div>
  );
}
