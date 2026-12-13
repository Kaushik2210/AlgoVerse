class Solution {
    public int numDecodings(String s) {
        if (s == null || s.isEmpty() || s.charAt(0) == '0') return 0;
        int previous = 1, beforePrevious = 1;
        for (int i = 1; i < s.length(); i++) {
            long current = s.charAt(i) == '0' ? 0 : previous;
            int pair = 10 * (s.charAt(i - 1) - '0') + s.charAt(i) - '0';
            if (pair >= 10 && pair <= 26) current += beforePrevious;
            if (current == 0) return 0;
            beforePrevious = previous;
            previous = (int) Math.min(current, Integer.MAX_VALUE);
        }
        return previous;
    }
}
