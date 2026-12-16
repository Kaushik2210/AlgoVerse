import java.util.Arrays;

class Solution {
    public int triangleNumber(int[] nums) {
        int[] sides = Arrays.stream(nums).filter(value -> value > 0).sorted().toArray();
        int count = 0;
        for (int longest = sides.length - 1; longest >= 2; longest--) {
            int left = 0, right = longest - 1;
            if ((long) sides[right - 1] + sides[right] <= sides[longest]) continue;
            while (left < right) {
                if ((long) sides[left] + sides[right] > sides[longest]) {
                    count += right - left;
                    right--;
                } else {
                    left++;
                }
            }
        }
        return count;
    }
}
