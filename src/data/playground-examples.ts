export interface PlaygroundExample {
  id: string;
  title: string;
  code: string;
}

export const PLAYGROUND_EXAMPLES: PlaygroundExample[] = [
  {
    id: "two-sum",
    title: "Two Sum (hash map)",
    code: `function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const partner = target - nums[i];
    if (seen.has(partner)) return [seen.get(partner), i];
    seen.set(nums[i], i);
  }
  return null;
}

console.log(twoSum([2, 7, 11, 15], 9)); // expect [0,1]
console.log(twoSum([3, 2, 4], 6)); // expect [1,2]
`,
  },
  {
    id: "binary-search",
    title: "Binary search",
    code: `function search(sorted, target) {
  let lo = 0;
  let hi = sorted.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    console.log("looking at index", mid, "value", sorted[mid]);
    if (sorted[mid] === target) return mid;
    if (sorted[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}

console.log("found at", search([1, 3, 5, 7, 9, 11, 13], 11)); // expect 5
`,
  },
  {
    id: "sliding-window",
    title: "Sliding window",
    code: `function longestUnique(s) {
  const lastSeen = new Map();
  let start = 0;
  let best = 0;
  for (let end = 0; end < s.length; end++) {
    const ch = s[end];
    if (lastSeen.has(ch)) start = Math.max(start, lastSeen.get(ch) + 1);
    lastSeen.set(ch, end);
    best = Math.max(best, end - start + 1);
  }
  return best;
}

console.log(longestUnique("abcabcbb")); // expect 3
console.log(longestUnique("pwwkew")); // expect 3
`,
  },
  {
    id: "bfs",
    title: "Breadth-first search",
    code: `const graph = {
  A: ["B", "C"],
  B: ["D"],
  C: ["D", "E"],
  D: ["F"],
  E: ["F"],
  F: [],
};

function distances(start) {
  const dist = { [start]: 0 };
  const queue = [start];
  while (queue.length) {
    const node = queue.shift();
    for (const next of graph[node]) {
      if (next in dist) continue;
      dist[next] = dist[node] + 1;
      queue.push(next);
    }
  }
  return dist;
}

console.log(distances("A"));
`,
  },
  {
    id: "coin-change",
    title: "Coin change (DP)",
    code: `function fewestCoins(coins, amount) {
  const dp = [0, ...new Array(amount).fill(Infinity)];
  for (let a = 1; a <= amount; a++) {
    for (const coin of coins) {
      if (coin <= a) dp[a] = Math.min(dp[a], dp[a - coin] + 1);
    }
  }
  return dp[amount] === Infinity ? -1 : dp[amount];
}

console.log(fewestCoins([1, 2, 5], 11)); // expect 3
console.log(fewestCoins([2], 3)); // expect -1
`,
  },
];
