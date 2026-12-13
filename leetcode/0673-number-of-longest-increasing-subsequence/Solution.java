import java.util.Arrays;

class Solution {
    private static class Best {
        int length;
        int ways;

        void merge(int otherLength, int otherWays) {
            if (otherLength > length) {
                length = otherLength;
                ways = otherWays;
            } else if (otherLength == length) {
                ways = (int) Math.min(Integer.MAX_VALUE, (long) ways + otherWays);
            }
        }
    }

    public int findNumberOfLIS(int[] nums) {
        int[] values = Arrays.stream(nums).distinct().sorted().toArray();
        Best[] tree = new Best[values.length + 1];
        for (int i = 1; i < tree.length; i++) tree[i] = new Best();

        for (int value : nums) {
            int rank = Arrays.binarySearch(values, value) + 1;
            Best predecessor = prefix(tree, rank - 1);
            int ways = predecessor.length == 0 ? 1 : predecessor.ways;
            for (int i = rank; i < tree.length; i += i & -i) {
                tree[i].merge(predecessor.length + 1, ways);
            }
        }
        return prefix(tree, values.length).ways;
    }

    private Best prefix(Best[] tree, int rank) {
        Best result = new Best();
        for (int i = rank; i > 0; i -= i & -i) {
            result.merge(tree[i].length, tree[i].ways);
        }
        return result;
    }
}
