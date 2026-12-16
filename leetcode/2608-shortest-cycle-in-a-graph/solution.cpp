#include <vector>
#include <queue>
#include <algorithm>
using namespace std;

class Solution {
public:
    int findShortestCycle(int n, vector<vector<int>>& edges) {
        vector<vector<int>> graph(n);
        for (auto& e : edges) {
            graph[e[0]].push_back(e[1]);
            graph[e[1]].push_back(e[0]);
        }

        vector<int> degree(n);
        queue<int> leaves;
        for (int node = 0; node < n; ++node) {
            degree[node] = static_cast<int>(graph[node].size());
            if (degree[node] <= 1) leaves.push(node);
        }
        while (!leaves.empty()) {
            int leaf = leaves.front();
            leaves.pop();
            degree[leaf] = 0;
            for (int neighbor : graph[leaf]) {
                if (degree[neighbor] > 1 && --degree[neighbor] == 1) {
                    leaves.push(neighbor);
                }
            }
        }

        int best = n + 1;
        vector<int> dist(n), parent(n);
        for (int start = 0; start < n; ++start) {
            if (degree[start] < 2) continue;
            fill(dist.begin(), dist.end(), -1);
            dist[start] = 0;
            parent[start] = -1;
            queue<int> pending;
            pending.push(start);

            while (!pending.empty()) {
                int node = pending.front();
                pending.pop();
                int depth = dist[node];
                if (2 * depth >= best) break;
                for (int neighbor : graph[node]) {
                    if (degree[neighbor] < 2) continue;
                    if (dist[neighbor] == -1) {
                        dist[neighbor] = depth + 1;
                        parent[neighbor] = node;
                        pending.push(neighbor);
                    } else if (neighbor != parent[node]) {
                        best = min(best, depth + dist[neighbor] + 1);
                        if (best == 3) return 3;
                    }
                }
            }
        }
        return best == n + 1 ? -1 : best;
    }
};
