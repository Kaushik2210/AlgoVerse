import type { CodeSamples } from "./types";
import { ADVANCED_DP_CODE } from "@/lib/algorithms/advancedDp";

export const ADVANCED_DP_CODE_SAMPLES: Record<keyof typeof ADVANCED_DP_CODE, CodeSamples> = {
  digit: {
    js: ADVANCED_DP_CODE.digit,
    python: `def count_without_four(n):
    digits = [int(c) for c in str(n)]
    total = 0
    for i, d in enumerate(digits):
        smaller = sum(1 for x in range(d) if x != 4)
        total += smaller * 9 ** (len(digits) - 1 - i)
        if d == 4:
            return total  # n itself is not allowed
    return total + 1  # n itself is allowed`,
    java: `static int countWithoutFour(int n) {
    String s = String.valueOf(n);
    int total = 0;
    for (int i = 0; i < s.length(); i++) {
        int d = s.charAt(i) - '0';
        int smaller = 0;
        for (int x = 0; x < d; x++) if (x != 4) smaller++;
        total += smaller * (int) Math.pow(9, s.length() - 1 - i);
        if (d == 4) return total;
    }
    return total + 1;
}`,
    cpp: `int countWithoutFour(int n) {
    string s = to_string(n);
    int total = 0;
    for (int i = 0; i < s.size(); i++) {
        int d = s[i] - '0';
        int smaller = 0;
        for (int x = 0; x < d; x++) if (x != 4) smaller++;
        total += smaller * (int)pow(9, s.size() - 1 - i);
        if (d == 4) return total;
    }
    return total + 1;
}`,
  },
  bitmask: {
    js: ADVANCED_DP_CODE.bitmask,
    python: `def cheapest_assignment(cost):
    n = len(cost)
    dp = [float("inf")] * (1 << n)
    dp[0] = 0
    for mask in range(1 << n):
        worker = bin(mask).count("1")
        for job in range(n):
            if mask & (1 << job):
                continue
            nxt = mask | (1 << job)
            dp[nxt] = min(dp[nxt], dp[mask] + cost[worker][job])
    return dp[-1]`,
    java: `static int cheapestAssignment(int[][] cost) {
    int n = cost.length;
    int[] dp = new int[1 << n];
    Arrays.fill(dp, Integer.MAX_VALUE);
    dp[0] = 0;
    for (int mask = 0; mask < (1 << n) - 1; mask++) {
        int worker = Integer.bitCount(mask);
        for (int job = 0; job < n; job++) {
            if ((mask & (1 << job)) != 0) continue;
            int next = mask | (1 << job);
            dp[next] = Math.min(dp[next], dp[mask] + cost[worker][job]);
        }
    }
    return dp[(1 << n) - 1];
}`,
    cpp: `int cheapestAssignment(const vector<vector<int>>& cost) {
    int n = cost.size();
    vector<int> dp(1 << n, INT_MAX);
    dp[0] = 0;
    for (int mask = 0; mask < (1 << n) - 1; mask++) {
        int worker = __builtin_popcount(mask);
        for (int job = 0; job < n; job++) {
            if (mask & (1 << job)) continue;
            int next = mask | (1 << job);
            dp[next] = min(dp[next], dp[mask] + cost[worker][job]);
        }
    }
    return dp.back();
}`,
  },
  tree: {
    js: ADVANCED_DP_CODE.tree,
    python: `def rob(root):
    def visit(node):
        kids = [visit(child) for child in node.children]
        take = node.value + sum(skip for _, skip in kids)
        skip = sum(max(pair) for pair in kids)
        return take, skip

    return max(visit(root))`,
    java: `static int[] visit(Node node) {
    int take = node.value, skip = 0;
    for (Node child : node.children) {
        int[] kid = visit(child);
        take += kid[1];
        skip += Math.max(kid[0], kid[1]);
    }
    return new int[] {take, skip};
}

static int rob(Node root) {
    int[] best = visit(root);
    return Math.max(best[0], best[1]);
}`,
    cpp: `pair<int, int> visit(Node* node) {
    int take = node->value, skip = 0;
    for (Node* child : node->children) {
        auto [t, s] = visit(child);
        take += s;
        skip += max(t, s);
    }
    return {take, skip};
}

int rob(Node* root) {
    auto [take, skip] = visit(root);
    return max(take, skip);
}`,
  },
  grid: {
    js: ADVANCED_DP_CODE.grid,
    python: `def min_path_sum(cost):
    dp = [row[:] for row in cost]
    for r in range(len(dp)):
        for c in range(len(dp[0])):
            if r == 0 and c == 0:
                continue
            up = dp[r - 1][c] if r > 0 else float("inf")
            left = dp[r][c - 1] if c > 0 else float("inf")
            dp[r][c] += min(up, left)
    return dp[-1][-1]`,
    java: `static int minPathSum(int[][] cost) {
    int rows = cost.length, cols = cost[0].length;
    int[] dp = new int[cols];
    for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
            if (r == 0 && c == 0) dp[c] = cost[0][0];
            else if (r == 0) dp[c] = dp[c - 1] + cost[r][c];
            else if (c == 0) dp[c] += cost[r][c];
            else dp[c] = Math.min(dp[c], dp[c - 1]) + cost[r][c];
        }
    }
    return dp[cols - 1];
}`,
    cpp: `int minPathSum(vector<vector<int>> dp) {
    for (int r = 0; r < dp.size(); r++) {
        for (int c = 0; c < dp[0].size(); c++) {
            if (r == 0 && c == 0) continue;
            int up = r > 0 ? dp[r - 1][c] : INT_MAX;
            int left = c > 0 ? dp[r][c - 1] : INT_MAX;
            dp[r][c] += min(up, left);
        }
    }
    return dp.back().back();
}`,
  },
  lis: {
    js: ADVANCED_DP_CODE.lis,
    python: `def length_of_lis(nums):
    length = [1] * len(nums)
    for i in range(len(nums)):
        for j in range(i):
            if nums[j] < nums[i]:
                length[i] = max(length[i], length[j] + 1)
    return max(length)`,
    java: `static int lengthOfLIS(int[] nums) {
    int[] length = new int[nums.length];
    int best = 0;
    for (int i = 0; i < nums.length; i++) {
        length[i] = 1;
        for (int j = 0; j < i; j++) {
            if (nums[j] < nums[i]) length[i] = Math.max(length[i], length[j] + 1);
        }
        best = Math.max(best, length[i]);
    }
    return best;
}`,
    cpp: `int lengthOfLIS(const vector<int>& nums) {
    vector<int> length(nums.size(), 1);
    for (int i = 0; i < nums.size(); i++) {
        for (int j = 0; j < i; j++) {
            if (nums[j] < nums[i]) length[i] = max(length[i], length[j] + 1);
        }
    }
    return *max_element(length.begin(), length.end());
}`,
  },
  interval: {
    js: ADVANCED_DP_CODE.interval,
    python: `def matrix_chain(dims):
    n = len(dims) - 1
    cost = [[0] * n for _ in range(n)]
    for span in range(2, n + 1):
        for i in range(n - span + 1):
            j = i + span - 1
            cost[i][j] = min(
                cost[i][k] + cost[k + 1][j] + dims[i] * dims[k + 1] * dims[j + 1]
                for k in range(i, j)
            )
    return cost[0][n - 1]`,
    java: `static int matrixChain(int[] dims) {
    int n = dims.length - 1;
    int[][] cost = new int[n][n];
    for (int len = 2; len <= n; len++) {
        for (int i = 0; i + len - 1 < n; i++) {
            int j = i + len - 1;
            cost[i][j] = Integer.MAX_VALUE;
            for (int k = i; k < j; k++) {
                cost[i][j] = Math.min(cost[i][j],
                    cost[i][k] + cost[k + 1][j] + dims[i] * dims[k + 1] * dims[j + 1]);
            }
        }
    }
    return cost[0][n - 1];
}`,
    cpp: `int matrixChain(const vector<int>& dims) {
    int n = dims.size() - 1;
    vector<vector<int>> cost(n, vector<int>(n, 0));
    for (int len = 2; len <= n; len++) {
        for (int i = 0; i + len - 1 < n; i++) {
            int j = i + len - 1;
            cost[i][j] = INT_MAX;
            for (int k = i; k < j; k++) {
                cost[i][j] = min(cost[i][j],
                    cost[i][k] + cost[k + 1][j] + dims[i] * dims[k + 1] * dims[j + 1]);
            }
        }
    }
    return cost[0][n - 1];
}`,
  },
  stateMachine: {
    js: ADVANCED_DP_CODE.stateMachine,
    python: `def max_profit(prices):
    hold, sold, rest = -prices[0], 0, 0
    for price in prices[1:]:
        hold, sold, rest = max(hold, rest - price), hold + price, max(rest, sold)
    return max(sold, rest)`,
    java: `static int maxProfit(int[] prices) {
    int hold = -prices[0], sold = 0, rest = 0;
    for (int d = 1; d < prices.length; d++) {
        int h = hold, s = sold, r = rest;
        hold = Math.max(h, r - prices[d]);
        sold = h + prices[d];
        rest = Math.max(r, s);
    }
    return Math.max(sold, rest);
}`,
    cpp: `int maxProfit(const vector<int>& prices) {
    int hold = -prices[0], sold = 0, rest = 0;
    for (int d = 1; d < prices.size(); d++) {
        int h = hold, s = sold, r = rest;
        hold = max(h, r - prices[d]);
        sold = h + prices[d];
        rest = max(r, s);
    }
    return max(sold, rest);
}`,
  },
};
