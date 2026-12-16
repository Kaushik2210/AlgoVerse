class Solution {
    public int superpalindromesInRange(String left, String right) {
        long lo = Long.parseLong(left);
        long hi = Long.parseLong(right);
        int count = 0;
        for (boolean oddLength : new boolean[]{true, false}) {
            for (int seed = 1; ; seed++) {
                long root = mirror(seed, oddLength);
                if (root > hi / root) break;

                long square = root * root;
                if (square >= lo && isPalindrome(square)) count++;
            }
        }

        return count;
    }

    private long mirror(int seed, boolean oddLength) {
        long root = seed;
        int tail = oddLength ? seed / 10 : seed;
        while (tail > 0) {
            root = root * 10 + tail % 10;
            tail /= 10;
        }
        return root;
    }

    private boolean isPalindrome(long n) {
        String s = Long.toString(n);
        int i = 0, j = s.length() - 1;
        while (i < j) {
            if (s.charAt(i) != s.charAt(j)) return false;
            i++;
            j--;
        }
        return true;
    }
}
