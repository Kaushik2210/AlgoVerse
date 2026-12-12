import java.util.Arrays;

class Solution {
    public boolean canPartitionKSubsets(int[] nums, int k) {
        int groups = k;
        if (nums.length < groups) return false;
        int total = 0;
        for (int value : nums) total += value;
        if (total % groups != 0) return false;
        int target = total / groups;
        int full = (1 << nums.length) - 1;
        int[] remainder = new int[full + 1];
        Arrays.fill(remainder, -1);
        remainder[0] = 0;
        for (int mask = 0; mask < full; mask++) {
            if (remainder[mask] < 0) continue;
            for (int i = 0; i < nums.length; i++) {
                if ((mask & (1 << i)) != 0 || remainder[mask] + nums[i] > target) continue;
                // A completed group leaves a remainder of zero for the next.
                remainder[mask | (1 << i)] = (remainder[mask] + nums[i]) % target;
            }
        }
        return remainder[full] == 0;
    }
}
