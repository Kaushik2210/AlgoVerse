class Solution {
    public int[] maxSlidingWindow(int[] nums, int k) {
        int[] result = new int[nums.length - k + 1];
        int[] candidates = new int[k];
        int head = 0, size = 0;
        for (int i = 0; i < nums.length; i++) {
            if (size > 0 && candidates[head] <= i - k) {
                head = (head + 1) % k;
                size--;
            }
            while (size > 0 && nums[candidates[(head + size - 1) % k]] <= nums[i]) {
                size--;
            }
            candidates[(head + size) % k] = i;
            size++;
            if (i >= k - 1) result[i - k + 1] = nums[candidates[head]];
        }
        return result;
    }
}
