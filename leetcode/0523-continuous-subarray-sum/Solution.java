import java.util.HashMap;
import java.util.Map;

class Solution {
    public boolean checkSubarraySum(int[] nums, int k) {
        Map<Long, Integer> firstIndex = new HashMap<>();
        firstIndex.put(0L, -1);

        long prefixSum = 0;
        long divisor = Math.abs((long) k);

        for (int i = 0; i < nums.length; i++) {
            prefixSum += nums[i];
            long remainder = divisor == 0 ? prefixSum : Math.floorMod(prefixSum, divisor);

            if (firstIndex.containsKey(remainder)) {
                if (i - firstIndex.get(remainder) >= 2) {
                    return true;
                }
            } else {
                firstIndex.put(remainder, i);
            }
        }

        return false;
    }
}
