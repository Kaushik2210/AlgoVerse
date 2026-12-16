import java.util.Arrays;

class Solution {
    public int maximumRemovals(String s, String p, int[] removable) {
        int[] removalStep = new int[s.length()];
        Arrays.fill(removalStep, removable.length + 1);
        for (int i = 0; i < removable.length; i++) removalStep[removable[i]] = i + 1;

        int lo = 0, hi = removable.length;

        while (lo < hi) {
            int mid = lo + (hi - lo + 1) / 2;
            if (isSubsequence(s, p, removalStep, mid)) {
                lo = mid;
            } else {
                hi = mid - 1;
            }
        }
        return lo;
    }

    private boolean isSubsequence(String s, String p, int[] removalStep, int k) {
        int j = 0;
        for (int i = 0; i < s.length() && j < p.length(); i++) {
            if (removalStep[i] <= k) continue;
            if (s.charAt(i) == p.charAt(j)) j++;
        }
        return j == p.length();
    }
}
