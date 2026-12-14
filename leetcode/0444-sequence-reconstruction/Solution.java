import java.util.Arrays;
import java.util.List;

class Solution {
    public boolean sequenceReconstruction(int[] nums, List<List<Integer>> sequences) {
        int n = nums.length;
        int[] position = new int[n + 1];
        Arrays.fill(position, -1);
        for (int i = 0; i < n; i++) {
            int value = nums[i];
            if (value < 1 || value > n || position[value] >= 0) return false;
            position[value] = i;
        }

        boolean[] seen = new boolean[n];
        boolean[] adjacent = new boolean[n];
        int touched = 0, forced = 0;
        for (List<Integer> sequence : sequences) {
            int previous = -2;
            for (int value : sequence) {
                if (value < 1 || value > n) return false;
                int current = position[value];
                if (current <= previous) return false;
                if (!seen[current]) {
                    seen[current] = true;
                    touched++;
                }
                if (previous >= 0 && current == previous + 1 && !adjacent[current]) {
                    adjacent[current] = true;
                    forced++;
                }
                previous = current;
            }
        }
        return touched == n && forced == Math.max(0, n - 1);
    }
}
