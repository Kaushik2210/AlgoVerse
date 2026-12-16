import java.util.Arrays;

class Solution {
    public int smallestDistancePair(int[] nums, int k) {
        Arrays.sort(nums);
        int low = 0, high = nums[nums.length - 1] - nums[0];
        while (low < high) {
            int mid = low + (high - low) / 2;
            if (hasEnoughPairs(nums, mid, k)) high = mid;
            else low = mid + 1;
        }
        return low;
    }

    private boolean hasEnoughPairs(int[] nums, int distance, int required) {
        long count = 0;
        int left = 0;
        for (int right = 0; right < nums.length; right++) {
            while (nums[right] - nums[left] > distance) left++;
            count += right - left;
            if (count >= required) return true;
        }
        return false;
    }
}
