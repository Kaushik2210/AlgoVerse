class Solution {
    public int countPrimes(int n) {
        if (n <= 2) return 0;

        // Slot i represents the odd number 2*i + 1.
        boolean[] composite = new boolean[n / 2];
        for (int prime = 3; (long) prime * prime < n; prime += 2) {
            if (composite[prime / 2]) continue;
            for (int i = prime * prime / 2; i < composite.length; i += prime) {
                composite[i] = true;
            }
        }

        int count = 1; // Prime 2 is separate; slot 0 represents 1.
        for (int i = 1; i < composite.length; i++) {
            if (!composite[i]) count++;
        }
        return count;
    }
}
