#include <climits>
#include <utility>
#include <vector>
using namespace std;

class Solution {
public:
    int findCheapestPrice(int n, vector<vector<int>>& flights, int src, int dst, int k) {
        vector<vector<pair<int, int>>> outgoing(n);
        for (const auto& flight : flights) {
            outgoing[flight[0]].emplace_back(flight[1], flight[2]);
        }

        vector<int> best(n, INT_MAX), pending(n, INT_MAX);
        best[src] = 0;
        vector<int> active{src}, next;
        for (int round = 0; round <= k && !active.empty(); ++round) {
            for (int city : active) {
                for (const auto& [to, price] : outgoing[city]) {
                    int candidate = best[city] + price;
                    if (candidate < best[to] && candidate < pending[to]) {
                        if (pending[to] == INT_MAX) next.push_back(to);
                        pending[to] = candidate;
                    }
                }
            }
            for (int city : next) {
                best[city] = pending[city];
                pending[city] = INT_MAX;
            }
            active.clear();
            active.swap(next);
        }
        return best[dst] == INT_MAX ? -1 : best[dst];
    }
};
