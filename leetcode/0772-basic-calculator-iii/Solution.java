import java.util.ArrayDeque;
import java.util.Deque;

class Solution {
    private record Frame(long total, long term, char op) {}

    public int calculate(String s) {
        Deque<Frame> stack = new ArrayDeque<>();
        long total = 0, term = 0, value = 0;
        char op = '+';
        for (int i = 0; i <= s.length(); i++) {
            char ch = i == s.length() ? '+' : s.charAt(i);
            if (ch == ' ') continue;
            if (ch >= '0' && ch <= '9') {
                value = value * 10 + ch - '0';
                continue;
            }
            if (ch == '(') {
                stack.push(new Frame(total, term, op));
                total = term = value = 0;
                op = '+';
                continue;
            }

            switch (op) {
                case '+': total += term; term = value; break;
                case '-': total += term; term = -value; break;
                case '*': term *= value; break;
                case '/': term /= value; break;
            }
            if (ch == ')') {
                value = total + term;
                Frame outer = stack.pop();
                total = outer.total();
                term = outer.term();
                op = outer.op();
            } else {
                op = ch;
                value = 0;
            }
        }
        return (int) (total + term);
    }
}
