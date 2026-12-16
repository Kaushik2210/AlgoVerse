import java.util.Arrays;

class Solution {
    public int threeSumClosest(int[] nums, int target) {
        Arrays.sort(nums);
        int n = nums.length;
        long best = (long) nums[0] + nums[1] + nums[2];

        for (int i = 0; i < n - 2; i++) {
            if (i > 0 && nums[i] == nums[i - 1]) continue;
            long smallest = (long) nums[i] + nums[i + 1] + nums[i + 2];
            if (smallest >= target) {
                if (Math.abs(smallest - target) < Math.abs(best - target)) best = smallest;
                break;
            }
            long largest = (long) nums[i] + nums[n - 2] + nums[n - 1];
            if (largest <= target) {
                if (Math.abs(largest - target) < Math.abs(best - target)) best = largest;
                continue;
            }

            int left = i + 1, right = n - 1;
            while (left < right) {
                long total = (long) nums[i] + nums[left] + nums[right];
                if (Math.abs(total - target) < Math.abs(best - target)) {
                    best = total;
                }
                if (total == target) {
                    return (int) total;
                } else if (total < target) {
                    left++;
                } else {
                    right--;
                }
            }
        }

        return (int) best;
    }
}
