class Solution {
    public boolean canReach(int[] arr, int start) {
        boolean[] seen = new boolean[arr.length];
        java.util.Deque<Integer> stack = new java.util.ArrayDeque<>();
        stack.push(start);
        seen[start] = true;
        while (!stack.isEmpty()) {
            int i = stack.pop(), jump = arr[i];
            if (jump == 0) return true;
            int forward = i + jump, backward = i - jump;
            if (forward < arr.length && !seen[forward]) {
                seen[forward] = true;
                stack.push(forward);
            }
            if (backward >= 0 && !seen[backward]) {
                seen[backward] = true;
                stack.push(backward);
            }
        }
        return false;
    }
}
