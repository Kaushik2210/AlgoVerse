class Solution {
    public int calculate(String s) {
        long total = 0, term = 0, number = 0;
        char operator = '+';
        for (int i = 0; i <= s.length(); i++) {
            char current = i == s.length() ? '+' : s.charAt(i);
            if (current == ' ') continue;
            if (current >= '0' && current <= '9') {
                number = number * 10 + (current - '0');
                continue;
            }

            switch (operator) {
                case '+': total += term; term = number; break;
                case '-': total += term; term = -number; break;
                case '*': term *= number; break;
                case '/': term /= number; break;
            }
            operator = current;
            number = 0;
        }
        return (int) (total + term);
    }
}
