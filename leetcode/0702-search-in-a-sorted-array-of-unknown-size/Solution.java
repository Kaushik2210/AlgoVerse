/**
 * // This is the ArrayReader's API interface.
 * // You should not implement it, or speculate about its implementation
 * interface ArrayReader {
 *     public int get(int index) {}
 * }
 */

class Solution {
    public int search(ArrayReader reader, int target) {
        if (target == Integer.MAX_VALUE) return -1;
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
}
