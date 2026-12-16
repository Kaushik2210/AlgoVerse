class Solution {
    public int totalHammingDistance(int[] nums) {
        int occupied = 0;
        for (int value : nums) occupied |= value;

        long total = 0;
        for (int bit = 0; occupied != 0; bit++, occupied >>>= 1) {
            if ((occupied & 1) == 0) continue;
            int ones = 0;
            for (int value : nums) ones += (value >>> bit) & 1;
            total += (long) ones * (nums.length - ones);
        }
        return (int) total;
    }
}
