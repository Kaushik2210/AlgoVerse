class Solution {
    public int longestValidParentheses(String s) {
        int[] stack = new int[s.length() + 1];
        int top = 0, best = 0;
        stack[0] = -1;
        for (int i = 0; i < s.length(); i++) {
            if (s.charAt(i) == '(') {
                stack[++top] = i;
            } else if (--top < 0) {
                stack[++top] = i;
            } else {
                best = Math.max(best, i - stack[top]);
            }
        }
        return best;
    }
}
