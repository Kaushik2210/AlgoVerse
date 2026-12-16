#include <unordered_map>
#include <utility>
#include <vector>
using namespace std;

class Solution {
    int find(vector<int>& parent, int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    }

    bool unite(vector<int>& parent, vector<int>& size, int a, int b) {
        int ra = find(parent, a), rb = find(parent, b);
        if (ra == rb) return false;
        if (size[ra] < size[rb]) swap(ra, rb);
        parent[rb] = ra;
        size[ra] += size[rb];
        return true;
    }

public:
    vector<int> numIslands2(int m, int n, vector<vector<int>>& positions) {
        unordered_map<long long, int> land;
        land.reserve(positions.size());
        vector<int> parent(positions.size()), size(positions.size());
        int islands = 0;
        vector<int> result;
        result.reserve(positions.size());
        const int directions[] = {-1, 0, 1, 0, -1};

        for (const auto& pos : positions) {
            int row = pos[0], col = pos[1];
            long long key = static_cast<long long>(row) * n + col;
            int id = static_cast<int>(land.size());
            if (!land.emplace(key, id).second) {
                result.push_back(islands);
                continue;
            }

            parent[id] = id;
            size[id] = 1;
            ++islands;
            for (int d = 0; d < 4; ++d) {
                int r = row + directions[d], c = col + directions[d + 1];
                if (r < 0 || r >= m || c < 0 || c >= n) continue;
                auto neighbor = land.find(static_cast<long long>(r) * n + c);
                if (neighbor != land.end() && unite(parent, size, id, neighbor->second)) {
                    --islands;
                }
            }
            result.push_back(islands);
        }
        return result;
    }
};
