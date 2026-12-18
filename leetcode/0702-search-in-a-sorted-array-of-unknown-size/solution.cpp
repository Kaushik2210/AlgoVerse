#include <climits>

/**
 * // This is the ArrayReader's API interface.
 * // You should not implement it, or speculate about its implementation
 * class ArrayReader {
 * public:
 *     int get(int index);
 * };
 */

class Solution {
public:
    int search(const ArrayReader& reader, int target) {
        if (target == INT_MAX) return -1;
        int lo = 0, bound = 1;
        while (true) {
            int value = reader.get(bound);
            if (value == target) return bound;
            if (value > target) break;
            lo = bound + 1;
            bound *= 2;
        }

        int hi = bound - 1;
        while (lo <= hi) {
            int mid = lo + (hi - lo) / 2;
            int val = reader.get(mid);
            if (val == target) {
                return mid;
            } else if (val < target) {
                lo = mid + 1;
            } else {
                hi = mid - 1;
            }
        }
        return -1;
    }
};
