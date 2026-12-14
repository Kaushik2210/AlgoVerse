#include <algorithm>
#include <vector>
using namespace std;

class Solution {
public:
    vector<vector<int>> reconstructQueue(vector<vector<int>>& people) {
        sort(people.begin(), people.end(), [](const auto& a, const auto& b) {
            return a[0] != b[0] ? a[0] < b[0] : a[1] > b[1];
        });
        int n = static_cast<int>(people.size());
        vector<int> free(n + 1);
        for (int i = 1; i <= n; i++) free[i] = i & -i;
        vector<vector<int>> answer(n);
        int highestStep = 1;
        while (highestStep <= n / 2) highestStep <<= 1;

        for (const auto& person : people) {
            int rank = person[1] + 1;
            int before = 0;
            for (int step = highestStep; step > 0; step >>= 1) {
                int candidate = before + step;
                if (candidate <= n && free[candidate] < rank) {
                    rank -= free[candidate];
                    before = candidate;
                }
            }

            answer[before] = person;
            for (int i = before + 1; i <= n; i += i & -i) {
                free[i]--;
            }
        }
        return answer;
    }
};
