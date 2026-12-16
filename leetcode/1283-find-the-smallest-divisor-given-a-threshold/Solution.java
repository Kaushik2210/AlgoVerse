class Solution {
    public int smallestDivisor(int[] nums, int threshold) {
        long total = 0;
        int hi = 0;
        for (int x : nums) {
            total += x;
            hi = Math.max(hi, x);
        }
        int lo = (int) ((total + threshold - 1) / threshold);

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

    private boolean feasible(int[] nums, int threshold, int d) {
        long sum = 0;
        for (int x : nums) {
            sum += 1 + (x - 1) / d;
            if (sum > threshold) return false;
        }
        return true;
    }
}
