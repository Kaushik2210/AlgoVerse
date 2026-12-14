class Solution {
    public int numSquares(int n) {
        if (n <= 1) return n;

        int root = (int) Math.sqrt(n);
        if (root * root == n) return 1;

        int reduced = n;
        while (reduced % 4 == 0) reduced /= 4;
        if (reduced % 8 == 7) return 4;

        int left = 1, right = root;
        while (left <= right) {
            long sum = (long) left * left + (long) right * right;
            if (sum == n) return 2;
            if (sum < n) left++;
            else right--;
        }
        return 3;
    }
}
