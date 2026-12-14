import java.util.ArrayDeque;
import java.util.Deque;

class Solution {
    private record Frame(long total, int sign) {}

    public int calculate(String s) {
        Deque<Frame> stack = new ArrayDeque<>();
        long total = 0;
        int sign = 1;
        int i = 0;
        while (i < s.length()) {
            char current = s.charAt(i);
            if (current >= '0' && current <= '9') {
                long number = 0;
                do {
                    number = number * 10 + (s.charAt(i) - '0');
                    i++;
                } while (i < s.length() && s.charAt(i) >= '0' && s.charAt(i) <= '9');

                total += sign * number;
                continue;
            }
            switch (current) {
                case '+': sign = 1; break;
                case '-': sign = -1; break;
                case '(':
                    stack.push(new Frame(total, sign));
                    total = 0;
                    sign = 1;
                    break;
                case ')':
                    Frame frame = stack.pop();
                    total = frame.total() + frame.sign() * total;
                    break;
            }
            i++;
        }
        return (int) total;
    }
}
