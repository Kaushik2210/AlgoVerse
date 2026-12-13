class Solution {
    public int[] searchRange(int[] nums, int target) {
        int left = bound(nums, target, false);
        if (left == nums.length || nums[left] != target) {
            return new int[]{-1, -1};
        }
        int right = bound(nums, target, true) - 1;
        return new int[]{left, right};
    }

    private int bound(int[] nums, int target, boolean skipEqual) {
        int lo = 0, hi = nums.length;
        while (lo < hi) {
            int mid = lo + (hi - lo) / 2;
            if (nums[mid] < target || (skipEqual && nums[mid] == target)) {
                lo = mid + 1;
            } else {
                hi = mid;
            }
        }
        return lo;
    }
}
