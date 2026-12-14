class Solution {
    public boolean predictTheWinner(int[] nums) {
        if (nums.length == 0) return true;
        int[] difference = nums.clone();
        for (int left = nums.length - 2; left >= 0; left--) {
            for (int right = left + 1; right < nums.length; right++) {
                int takeLeft = nums[left] - difference[right];
                int takeRight = nums[right] - difference[right - 1];
                difference[right] = Math.max(takeLeft, takeRight);
            }
        }
        return difference[nums.length - 1] >= 0;
    }
}
