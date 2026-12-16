import java.util.List;
import java.util.ArrayList;
import java.util.Arrays;

class Solution {

    public List<List<Integer>> combinationSum2(int[] candidates, int target) {
        Arrays.sort(candidates);
        List<List<Integer>> result = new ArrayList<>();

        int[] suffixSum = new int[candidates.length + 1];
        for (int i = candidates.length - 1; i >= 0; i--) {
            suffixSum[i] = candidates[i] + suffixSum[i + 1];
        }
        backtrack(candidates, suffixSum, 0, target, new ArrayList<>(), result);
        return result;
    }

    private void backtrack(int[] candidates, int[] suffixSum, int start, int remaining,
                           List<Integer> path, List<List<Integer>> result) {
        if (remaining == 0) {
            result.add(new ArrayList<>(path));
            return;
        }

        if (suffixSum[start] < remaining) return;

        for (int i = start; i < candidates.length; i++) {
            if (candidates[i] > remaining) {
                break;
            }
            if (i > start && candidates[i] == candidates[i - 1]) {
                continue;
            }

            path.add(candidates[i]);
            backtrack(candidates, suffixSum, i + 1, remaining - candidates[i], path, result);
            path.remove(path.size() - 1);
        }
    }
}
