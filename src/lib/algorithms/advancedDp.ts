import type { StepSequence } from "./types";
import type { DPVizState } from "./dp";

type Cell = [number, number];
type Grid = (number | null)[][];

function recorder(rowLabels: string[], colLabels: string[]) {
  const grid: Grid = rowLabels.map(() => Array<number | null>(colLabels.length).fill(null));
  const steps: StepSequence<DPVizState> = [];
  const push = (
    narration: string,
    highlightedLine: number,
    extra: { current?: Cell; deps?: Cell[]; resultCell?: Cell } = {}
  ) =>
    steps.push({
      state: {
        rows: rowLabels.length,
        cols: colLabels.length,
        rowLabels,
        colLabels,
        grid: grid.map((row) => [...row]),
        ...extra,
      },
      narration,
      highlightedLine,
    });
  return { grid, steps, push };
}

const indexLabels = (n: number) => Array.from({ length: n }, (_, i) => `${i}`);

// ---------------------------------------------------------------------------
// Grid DP: cheapest path from the top-left to the bottom-right corner.
// ---------------------------------------------------------------------------

export const PATH_GRID = [
  [1, 3, 1, 2],
  [1, 5, 1, 3],
  [4, 2, 1, 1],
];

export function minPathSumSteps(cost: number[][]): StepSequence<DPVizState> {
  const rows = cost.length;
  const cols = cost[0].length;
  const { grid, steps, push } = recorder(indexLabels(rows), indexLabels(cols));
  push("dp[r][c] will hold the cheapest total to reach cell (r, c), moving only right or down.", 2);

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const deps: Cell[] = [];
      if (r > 0) deps.push([r - 1, c]);
      if (c > 0) deps.push([r, c - 1]);
      const best = deps.length ? Math.min(...deps.map(([i, j]) => grid[i][j] as number)) : 0;
      grid[r][c] = best + cost[r][c];
      push(
        deps.length
          ? `Cell (${r}, ${c}) costs ${cost[r][c]}. Cheapest way in is ${best}, so the total is ${grid[r][c]}.`
          : `The start cell costs ${cost[r][c]}.`,
        7,
        { current: [r, c], deps }
      );
    }
  }

  push(`The cheapest path to the bottom-right corner costs ${grid[rows - 1][cols - 1]}.`, 10, {
    resultCell: [rows - 1, cols - 1],
  });
  return steps;
}

// ---------------------------------------------------------------------------
// Longest increasing subsequence: each cell looks back at all smaller values.
// ---------------------------------------------------------------------------

export const LIS_INPUT = [10, 9, 2, 5, 3, 7, 101, 18];

export function lisSteps(nums: number[]): StepSequence<DPVizState> {
  const { grid, steps, push } = recorder(["value", "length"], indexLabels(nums.length));
  nums.forEach((v, i) => (grid[0][i] = v));
  push("length[i] is the longest increasing subsequence that ends exactly at position i.", 2);

  let bestAt = 0;
  for (let i = 0; i < nums.length; i++) {
    const deps: Cell[] = [];
    let best = 0;
    for (let j = 0; j < i; j++) {
      if (nums[j] < nums[i]) {
        deps.push([1, j]);
        best = Math.max(best, grid[1][j] as number);
      }
    }
    grid[1][i] = best + 1;
    if ((grid[1][i] as number) > (grid[1][bestAt] as number)) bestAt = i;
    push(
      deps.length
        ? `${nums[i]} can extend ${deps.length} earlier smaller value(s). The longest has length ${best}, giving ${best + 1}.`
        : `Nothing before ${nums[i]} is smaller, so it starts a run of length 1.`,
      6,
      { current: [1, i], deps }
    );
  }

  push(`The longest increasing subsequence has length ${grid[1][bestAt]}.`, 9, { resultCell: [1, bestAt] });
  return steps;
}

// ---------------------------------------------------------------------------
// Interval DP: matrix chain multiplication, solved by increasing span length.
// ---------------------------------------------------------------------------

/** Matrix i has size DIMS[i] x DIMS[i + 1]. */
export const CHAIN_DIMS = [10, 30, 5, 60, 8];

export function matrixChainSteps(dims: number[]): StepSequence<DPVizState> {
  const n = dims.length - 1;
  const labels = Array.from({ length: n }, (_, i) => `M${i + 1}`);
  const { grid, steps, push } = recorder(labels, labels);
  for (let i = 0; i < n; i++) grid[i][i] = 0;
  push("cost[i][j] is the fewest multiplications to combine matrices i through j. One matrix alone costs 0.", 3);

  for (let len = 2; len <= n; len++) {
    for (let i = 0; i + len - 1 < n; i++) {
      const j = i + len - 1;
      let best = Infinity;
      let split = i;
      for (let k = i; k < j; k++) {
        const total =
          (grid[i][k] as number) + (grid[k + 1][j] as number) + dims[i] * dims[k + 1] * dims[j + 1];
        if (total < best) {
          best = total;
          split = k;
        }
      }
      grid[i][j] = best;
      push(
        `Span ${labels[i]} to ${labels[j]}: the best split is after ${labels[split]}, costing ${best}.`,
        9,
        { current: [i, j], deps: [[i, split], [split + 1, j]] }
      );
    }
  }

  push(`Multiplying the whole chain takes at least ${grid[0][n - 1]} scalar multiplications.`, 13, {
    resultCell: [0, n - 1],
  });
  return steps;
}

// ---------------------------------------------------------------------------
// State machine DP: buy and sell stock with a one-day cooldown.
// ---------------------------------------------------------------------------

export const STOCK_PRICES = [1, 2, 3, 0, 2];

export function stockCooldownSteps(prices: number[]): StepSequence<DPVizState> {
  const { grid, steps, push } = recorder(["price", "holding", "just sold", "resting"], indexLabels(prices.length));
  prices.forEach((p, i) => (grid[0][i] = p));
  push("Each day you are in one of three states. Each cell is the most cash possible in that state.", 2);

  grid[1][0] = -prices[0];
  grid[2][0] = 0;
  grid[3][0] = 0;
  push(`Day 0: buying leaves ${-prices[0]}. Doing nothing leaves 0.`, 3, { current: [1, 0] });

  for (let d = 1; d < prices.length; d++) {
    const hold = grid[1][d - 1] as number;
    const sold = grid[2][d - 1] as number;
    const rest = grid[3][d - 1] as number;

    grid[1][d] = Math.max(hold, rest - prices[d]);
    push(`Day ${d}, holding: keep the share (${hold}) or buy after resting (${rest - prices[d]}).`, 6, {
      current: [1, d],
      deps: [[1, d - 1], [3, d - 1]],
    });
    grid[2][d] = hold + prices[d];
    push(`Day ${d}, just sold: sell the share held yesterday for ${prices[d]}.`, 7, {
      current: [2, d],
      deps: [[1, d - 1]],
    });
    grid[3][d] = Math.max(rest, sold);
    push(`Day ${d}, resting: keep resting (${rest}) or cool down after selling (${sold}).`, 8, {
      current: [3, d],
      deps: [[3, d - 1], [2, d - 1]],
    });
  }

  const last = prices.length - 1;
  const row = (grid[2][last] as number) >= (grid[3][last] as number) ? 2 : 3;
  push(`The best profit is ${grid[row][last]}, ending without a share.`, 10, { resultCell: [row, last] });
  return steps;
}

// ---------------------------------------------------------------------------
// Bitmask DP: give each worker one job at the lowest total cost.
// ---------------------------------------------------------------------------

/** ASSIGN_COSTS[worker][job] */
export const ASSIGN_COSTS = [
  [9, 2, 7],
  [6, 4, 3],
  [5, 8, 1],
];

export function assignmentSteps(cost: number[][]): StepSequence<DPVizState> {
  const n = cost.length;
  const size = 1 << n;
  const labels = Array.from({ length: size }, (_, m) => m.toString(2).padStart(n, "0"));
  const { grid, steps, push } = recorder(["cost"], labels);
  grid[0][0] = 0;
  push("Each column is a set of taken jobs, one bit per job. With no jobs taken the cost is 0.", 3, {
    current: [0, 0],
  });

  for (let mask = 1; mask < size; mask++) {
    const deps: Cell[] = [];
    const jobs: number[] = [];
    for (let job = 0; job < n; job++) if (mask & (1 << job)) jobs.push(job);
    const worker = jobs.length - 1;
    let best = Infinity;
    let bestJob = jobs[0];
    for (const job of jobs) {
      const before = mask ^ (1 << job);
      deps.push([0, before]);
      const total = (grid[0][before] as number) + cost[worker][job];
      if (total < best) {
        best = total;
        bestJob = job;
      }
    }
    grid[0][mask] = best;
    push(`Set ${labels[mask]}: worker ${worker} does the last of these jobs. Giving them job ${bestJob} costs ${best}.`, 9, {
      current: [0, mask],
      deps,
    });
  }

  push(`With every job taken, the cheapest assignment costs ${grid[0][size - 1]}.`, 13, {
    resultCell: [0, size - 1],
  });
  return steps;
}

// ---------------------------------------------------------------------------
// Tree DP: the most money from a tree of houses without robbing a parent and
// its child. Each node reports two numbers to its parent.
// ---------------------------------------------------------------------------

export interface HouseNode {
  name: string;
  value: number;
  children: HouseNode[];
}

const house = (name: string, value: number, children: HouseNode[] = []): HouseNode => ({ name, value, children });

export const HOUSE_TREE: HouseNode = house("F", 3, [
  house("C", 4, [house("A", 1), house("B", 3)]),
  house("E", 5, [house("D", 1)]),
]);

export function treeRobSteps(root: HouseNode): StepSequence<DPVizState> {
  const order: HouseNode[] = [];
  const collect = (node: HouseNode) => {
    node.children.forEach(collect);
    order.push(node);
  };
  collect(root);

  const { grid, steps, push } = recorder(["value", "rob", "skip"], order.map((node) => node.name));
  order.forEach((node, i) => (grid[0][i] = node.value));
  push("Houses are listed children first, so every child is solved before its parent.", 2);

  order.forEach((node, i) => {
    const kids = node.children.map((child) => order.indexOf(child));
    const rob = node.value + kids.reduce((sum, k) => sum + (grid[2][k] as number), 0);
    grid[1][i] = rob;
    push(
      kids.length
        ? `Rob ${node.name}: take its ${node.value} plus the "skip" totals of its children, giving ${rob}.`
        : `${node.name} has no children. Robbing it gives ${rob}.`,
      4,
      { current: [1, i], deps: kids.map((k): Cell => [2, k]) }
    );
    const skip = kids.reduce((sum, k) => sum + Math.max(grid[1][k] as number, grid[2][k] as number), 0);
    grid[2][i] = skip;
    push(`Skip ${node.name}: each child contributes its better total, giving ${skip}.`, 5, {
      current: [2, i],
      deps: kids.flatMap((k): Cell[] => [[1, k], [2, k]]),
    });
  });

  const last = order.length - 1;
  const row = (grid[1][last] as number) >= (grid[2][last] as number) ? 1 : 2;
  push(`The most that can be taken from the whole tree is ${grid[row][last]}.`, 9, { resultCell: [row, last] });
  return steps;
}

// ---------------------------------------------------------------------------
// Digit DP: count the numbers from 0 to n that contain no digit 4. Walk the
// digits of n from the left while the number built so far still equals n's
// prefix, and count every way of putting a smaller digit in the next place.
// ---------------------------------------------------------------------------

export const DIGIT_LIMIT = 357;

export function digitDpSteps(n: number): StepSequence<DPVizState> {
  const digits = String(n).split("").map(Number);
  const len = digits.length;
  const { grid, steps, push } = recorder(["digit", "smaller", "free fill", "counted"], digits.map((_, i) => `${i}`));
  digits.forEach((d, i) => (grid[0][i] = d));
  push(`Count numbers from 0 to ${n} with no digit 4. Fix the digits of ${n} from the left, and at each place count the smaller digits we could use instead.`, 2);

  let total = 0;
  let stopped = false;
  for (let i = 0; i < len && !stopped; i++) {
    let smaller = 0;
    for (let x = 0; x < digits[i]; x++) if (x !== 4) smaller++;
    grid[1][i] = smaller;
    push(`Place ${i}: digits below ${digits[i]} that are not 4 give ${smaller} choice(s).`, 6, { current: [1, i], deps: [[0, i]] });
    const free = 9 ** (len - 1 - i);
    grid[2][i] = free;
    push(`Each choice frees the ${len - 1 - i} place(s) to its right, which can use any of 9 digits: ${free} ways.`, 7, { current: [2, i] });
    grid[3][i] = smaller * free;
    total += smaller * free;
    push(`${smaller} x ${free} = ${smaller * free} numbers counted here. Running total: ${total}.`, 7, {
      current: [3, i],
      deps: [[1, i], [2, i]],
    });
    if (digits[i] === 4) {
      stopped = true;
      push(`${n}'s own digit here is 4, so nothing that matches ${n} this far can be counted. Stop.`, 8);
    }
  }

  if (!stopped) total += 1;
  push(
    stopped
      ? `${total} numbers from 0 to ${n} contain no digit 4.`
      : `Add 1 for ${n} itself, which has no 4. ${total} numbers from 0 to ${n} contain no digit 4.`,
    10,
    { resultCell: [3, Math.min(len, digits.findIndex((d) => d === 4) === -1 ? len : digits.findIndex((d) => d === 4) + 1) - 1] }
  );
  return steps;
}

export const ADVANCED_DP_CODE = {
  digit: `function countWithoutFour(n) {
  const digits = String(n).split("").map(Number);
  let total = 0;
  for (let i = 0; i < digits.length; i++) {
    let smaller = 0;
    for (let x = 0; x < digits[i]; x++) if (x !== 4) smaller++;
    total += smaller * 9 ** (digits.length - 1 - i);
    if (digits[i] === 4) return total; // n itself is not allowed
  }
  return total + 1; // n itself is allowed
}`,
  bitmask: `function cheapestAssignment(cost) {
  const n = cost.length;
  const dp = new Array(1 << n).fill(Infinity);
  dp[0] = 0;
  for (let mask = 0; mask < 1 << n; mask++) {
    const worker = mask.toString(2).split("1").length - 1;
    for (let job = 0; job < n; job++) {
      if (mask & (1 << job)) continue;
      const next = mask | (1 << job);
      dp[next] = Math.min(dp[next], dp[mask] + cost[worker][job]);
    }
  }
  return dp[(1 << n) - 1];
}`,
  tree: `function rob(root) {
  function visit(node) {
    const kids = node.children.map(visit);
    const take = node.value + kids.reduce((s, k) => s + k.skip, 0);
    const skip = kids.reduce((s, k) => s + Math.max(k.take, k.skip), 0);
    return { take, skip };
  }
  const { take, skip } = visit(root);
  return Math.max(take, skip);
}`,
  grid: `function minPathSum(cost) {
  const dp = cost.map((row) => [...row]);
  for (let r = 0; r < dp.length; r++) {
    for (let c = 0; c < dp[0].length; c++) {
      if (r === 0 && c === 0) continue;
      const up = r > 0 ? dp[r - 1][c] : Infinity;
      dp[r][c] += Math.min(up, c > 0 ? dp[r][c - 1] : Infinity);
    }
  }
  return dp[dp.length - 1][dp[0].length - 1];
}`,
  lis: `function lengthOfLIS(nums) {
  const length = new Array(nums.length).fill(1);
  for (let i = 0; i < nums.length; i++) {
    for (let j = 0; j < i; j++) {
      if (nums[j] < nums[i]) {
        length[i] = Math.max(length[i], length[j] + 1);
      }
    }
  }
  return Math.max(...length);
}`,
  interval: `function matrixChain(dims) {
  const n = dims.length - 1;
  const cost = Array.from({ length: n }, () => new Array(n).fill(0));
  for (let len = 2; len <= n; len++) {
    for (let i = 0; i + len - 1 < n; i++) {
      const j = i + len - 1;
      cost[i][j] = Infinity;
      for (let k = i; k < j; k++) {
        cost[i][j] = Math.min(cost[i][j],
          cost[i][k] + cost[k + 1][j] + dims[i] * dims[k + 1] * dims[j + 1]);
      }
    }
  }
  return cost[0][n - 1];
}`,
  stateMachine: `function maxProfit(prices) {
  // three states, updated together each day
  let hold = -prices[0], sold = 0, rest = 0;
  for (let d = 1; d < prices.length; d++) {
    const [h, s, r] = [hold, sold, rest];
    hold = Math.max(h, r - prices[d]);
    sold = h + prices[d];
    rest = Math.max(r, s);
  }
  return Math.max(sold, rest);
}`,
};
