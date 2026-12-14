#include <vector>

class Solution {
    bool canReach(int node, const std::vector<std::vector<int>>& graph, std::vector<int>& reaches) {
        if (reaches[node] >= 0) return reaches[node] == 1;
        for (int next : graph[node]) {
            if (canReach(next, graph, reaches)) {
                reaches[node] = 1;
                return true;
            }
        }
        reaches[node] = 0;
        return false;
    }

    void collect(int node, int target, const std::vector<std::vector<int>>& graph,
                 std::vector<int>& reaches, std::vector<int>& path, std::vector<std::vector<int>>& result) {
        if (node == target) {
            result.push_back(path);
            return;
        }
        for (int next : graph[node]) {
            if (!canReach(next, graph, reaches)) continue;
            path.push_back(next);
            collect(next, target, graph, reaches, path, result);
            path.pop_back();
        }
    }

public:
    std::vector<std::vector<int>> allPathsSourceTarget(std::vector<std::vector<int>>& graph) {
        std::vector<std::vector<int>> result;
        int target = static_cast<int>(graph.size()) - 1;
        std::vector<int> reaches(graph.size(), -1);
        reaches[target] = 1;
        if (canReach(0, graph, reaches)) {
            std::vector<int> path{0};
            collect(0, target, graph, reaches, path, result);
        }
        return result;
    }
};
