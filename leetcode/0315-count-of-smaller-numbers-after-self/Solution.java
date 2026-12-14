import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;

class Solution {
    public List<Integer> countSmaller(int[] nums) {
        int[] values = Arrays.stream(nums).distinct().sorted().toArray();
        int[] tree = new int[values.length + 1];
        List<Integer> result = new ArrayList<>(nums.length);
        for (int i = 0; i < nums.length; i++) result.add(0);

        for (int pos = nums.length - 1; pos >= 0; pos--) {
            int rank = Arrays.binarySearch(values, nums[pos]) + 1;
            int count = 0;
            for (int i = rank - 1; i > 0; i -= i & -i) {
                count += tree[i];
            }
            result.set(pos, count);
            for (int i = rank; i < tree.length; i += i & -i) {
                tree[i]++;
            }
        }
        return result;
    }
}
