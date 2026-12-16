class Solution {
    public boolean canJump(int[] nums) {
        int last = nums.length - 1;
        int farthest = 0;

        for (int i = 0; i < nums.length; i++) {
            if (i > farthest) {
                return false;
            }
            if (nums[i] >= last - i) {
                return true;
            }
            farthest = Math.max(farthest, i + nums[i]);
        }

        return true;
    }
}
