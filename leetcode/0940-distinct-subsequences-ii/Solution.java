class Solution {
    public int distinctSubseqII(String s) {
        final int mod = 1_000_000_007;
        int[] ending = new int[26];
        int total = 0;
        for (int i = 0; i < s.length(); i++) {
            int letter = s.charAt(i) - 'a';
            int next = (total + 1) % mod;
            total = (int) (((long) total - ending[letter] + next + mod) % mod);
            ending[letter] = next;
        }
        return total;
    }
}
