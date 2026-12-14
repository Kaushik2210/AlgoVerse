class Solution {
    public int findTargetSumWays(int[] nums, int target) {
        int total = 0;
        for (int num : nums) total += num;

        long smaller = total - Math.abs((long) target);
        if (smaller < 0 || smaller % 2 != 0) return 0;

        int goal = (int) (smaller / 2);
        int[] ways = new int[goal + 1];
        ways[0] = 1;
        for (int num : nums) {
            for (int sum = goal; sum >= num; sum--) {
                ways[sum] += ways[sum - num];
            }
        }
        return ways[goal];
    }
}
