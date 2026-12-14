import java.math.BigInteger;

class Solution {
    public boolean canPartition(int[] nums) {
        int total = 0;
        for (int value : nums) total += value;
        if (total % 2 != 0) return false;

        int target = total / 2;
        BigInteger keep = BigInteger.ONE.shiftLeft(target + 1).subtract(BigInteger.ONE);
        BigInteger reachable = BigInteger.ONE;
        for (int value : nums) {
            reachable = reachable.or(reachable.shiftLeft(value)).and(keep);
            if (reachable.testBit(target)) return true;
        }
        return reachable.testBit(target);
    }
}
