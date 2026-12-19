class Solution {
    public int nthUglyNumber(int n) {
        int[] ugly = new int[n];
        ugly[0] = 1;
        int p2 = 0, p3 = 0, p5 = 0;

        for (int i = 1; i < n; i++) {
            long next2 = (long) ugly[p2] * 2;
            long next3 = (long) ugly[p3] * 3;
            long next5 = (long) ugly[p5] * 5;
            long nextUgly = Math.min(next2, Math.min(next3, next5));
            ugly[i] = (int) nextUgly;

            if (nextUgly == next2) p2++;
            if (nextUgly == next3) p3++;
            if (nextUgly == next5) p5++;
        }

        return ugly[n - 1];
    }
}
