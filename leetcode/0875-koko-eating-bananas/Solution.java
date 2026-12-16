class Solution {
    public int minEatingSpeed(int[] piles, int h) {
        long total = 0;
        int hi = 0;
        for (int p : piles) {
            total += p;
            hi = Math.max(hi, p);
        }
        int lo = (int) ((total + h - 1) / h);

        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (feasible(piles, h, mid)) {
                hi = mid;
            } else {
                lo = mid + 1;
            }
        }
        return lo;
    }

    private boolean feasible(int[] piles, int h, int k) {
        long hours = 0;
        for (int p : piles) {
            hours += 1 + (p - 1) / k;
            if (hours > h) return false;
        }
        return true;
    }
}
