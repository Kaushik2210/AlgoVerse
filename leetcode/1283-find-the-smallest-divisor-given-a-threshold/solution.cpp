#include <vector>
#include <algorithm>
using namespace std;

class Solution {
public:
    int smallestDivisor(vector<int>& nums, int threshold) {
        long long total = 0;
        int hi = 0;
        for (int x : nums) {
            total += x;
            hi = max(hi, x);
        }
        int lo = static_cast<int>((total + threshold - 1) / threshold);

        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (feasible(nums, threshold, mid)) {
                hi = mid;
            } else {
                lo = mid + 1;
            }
        }
        return lo;
    }

private:
    bool feasible(const vector<int>& nums, int threshold, int d) {
        long long sum = 0;
        for (int x : nums) {
            sum += 1 + (x - 1) / d;
            if (sum > threshold) return false;
        }
        return true;
    }
};
