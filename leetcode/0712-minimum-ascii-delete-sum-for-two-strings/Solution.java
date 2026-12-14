class Solution {
    public int minimumDeleteSum(String s1, String s2) {
        if (s1.length() < s2.length()) return minimumDeleteSum(s2, s1);
        int[] cost = new int[s2.length() + 1];
        for (int j = 1; j < cost.length; j++) {
            cost[j] = cost[j - 1] + s2.charAt(j - 1);
        }

        for (int i = 0; i < s1.length(); i++) {
            char first = s1.charAt(i);
            int diagonal = cost[0];
            cost[0] += first;
            for (int j = 1; j < cost.length; j++) {
                char second = s2.charAt(j - 1);
                int above = cost[j];
                cost[j] = first == second
                        ? diagonal : Math.min(above + first, cost[j - 1] + second);
                diagonal = above;
            }
        }
        return cost[s2.length()];
    }
}
