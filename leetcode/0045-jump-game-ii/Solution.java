class Solution {
    public int jump(int[] nums) {
        int last = nums.length - 1;
        int jumps = 0, end = 0, farthest = 0;
        for (int i = 0; i < last; i++) {
            farthest = Math.max(farthest, i + Math.min(nums[i], last - i));
            if (i == end) {
                if (end == farthest) return -1;
                jumps++;
                end = farthest;
                if (end == last) return jumps;
            }
        }
        return jumps;
    }
}
