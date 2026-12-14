class Solution {
    public int uniquePaths(int m, int n) {
        int choose = Math.min(m, n) - 1;
        int other = Math.max(m, n) - 1;
        long paths = 1;
        for (int i = 1; i <= choose; i++) {
            paths = paths * (other + i) / i;
        }
        return (int) paths;
    }
}
