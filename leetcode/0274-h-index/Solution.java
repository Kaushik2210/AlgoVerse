class Solution {
    public int hIndex(int[] citations) {
        int n = citations.length;
        int[] counts = new int[n + 1];
        for (int value : citations) {
            counts[Math.min(n, value)]++;
        }

        int atLeast = 0;
        for (int h = n; h >= 1; h--) {
            atLeast += counts[h];
            if (atLeast >= h) return h;
        }
        return 0;
    }
}
