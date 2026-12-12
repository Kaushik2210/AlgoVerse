export interface PlaygroundExample {
  id: string;
  title: string;
  code: string;
  python: string;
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
    python: `def two_sum(nums, target):
    seen = {}
    for i, n in enumerate(nums):
        partner = target - n
        if partner in seen:
            return [seen[partner], i]
        seen[n] = i
    return None


print(two_sum([2, 7, 11, 15], 9))  # expect [0, 1]
print(two_sum([3, 2, 4], 6))  # expect [1, 2]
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
    python: `def search(sorted_list, target):
    lo, hi = 0, len(sorted_list) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        print("looking at index", mid, "value", sorted_list[mid])
        if sorted_list[mid] == target:
            return mid
        if sorted_list[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1


print("found at", search([1, 3, 5, 7, 9, 11, 13], 11))  # expect 5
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
    python: `def longest_unique(s):
    last_seen = {}
    start = best = 0
    for end, ch in enumerate(s):
        if ch in last_seen:
            start = max(start, last_seen[ch] + 1)
        last_seen[ch] = end
        best = max(best, end - start + 1)
    return best


print(longest_unique("abcabcbb"))  # expect 3
print(longest_unique("pwwkew"))  # expect 3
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
    python: `from collections import deque

graph = {
    "A": ["B", "C"],
    "B": ["D"],
    "C": ["D", "E"],
    "D": ["F"],
    "E": ["F"],
    "F": [],
}


def distances(start):
    dist = {start: 0}
    queue = deque([start])
    while queue:
        node = queue.popleft()
        for nxt in graph[node]:
            if nxt not in dist:
                dist[nxt] = dist[node] + 1
                queue.append(nxt)
    return dist


print(distances("A"))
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
    python: `def fewest_coins(coins, amount):
    dp = [0] + [float("inf")] * amount
    for a in range(1, amount + 1):
        for coin in coins:
            if coin <= a:
                dp[a] = min(dp[a], dp[a - coin] + 1)
    return -1 if dp[amount] == float("inf") else dp[amount]


print(fewest_coins([1, 2, 5], 11))  # expect 3
print(fewest_coins([2], 3))  # expect -1
`,
  },
];
