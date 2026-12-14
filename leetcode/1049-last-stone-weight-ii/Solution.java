import java.math.BigInteger;

class Solution {
    public int lastStoneWeightII(int[] stones) {
        int total = 0;
        for (int weight : stones) total += weight;
        int target = total / 2;
        BigInteger keep = BigInteger.ONE.shiftLeft(target + 1).subtract(BigInteger.ONE);
        BigInteger reachable = BigInteger.ONE;

        for (int weight : stones) {
            reachable = reachable.or(reachable.shiftLeft(weight)).and(keep);
            if (reachable.testBit(target)) return total % 2;
        }
        int best = reachable.bitLength() - 1;
        return total - 2 * best;
    }
}
