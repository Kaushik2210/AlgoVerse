#include <queue>
#include <vector>

class Solution {
public:
    bool canFinish(int numCourses, const std::vector<std::vector<int>>& prerequisites) {
        std::vector<std::vector<int>> next(numCourses);
        std::vector<int> pending(numCourses);
        for (const auto& edge : prerequisites) {
            next[edge[1]].push_back(edge[0]);
            ++pending[edge[0]];
        }

        std::queue<int> ready;
        for (int i = 0; i < numCourses; ++i) {
            if (pending[i] == 0) ready.push(i);
        }
        int completed = 0;
        while (!ready.empty()) {
            int course = ready.front();
            ready.pop();
            ++completed;
            for (int after : next[course]) {
                if (--pending[after] == 0) ready.push(after);
            }
        }
        return completed == numCourses;
    }
};
