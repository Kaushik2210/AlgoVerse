import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

class Solution {
    public List<Integer> diffWaysToCompute(String expression) {
        List<Long> values = solve(expression, new HashMap<>());
        List<Integer> result = new ArrayList<>(values.size());
        for (long value : values) result.add((int) value);
        return result;
    }

    private List<Long> solve(String expression, Map<String, List<Long>> memo) {
        if (memo.containsKey(expression)) {
            return memo.get(expression);
        }

        if (isNumber(expression)) {
            List<Long> single = new ArrayList<>();
            single.add(Long.parseLong(expression));
            memo.put(expression, single);
            return single;
        }

        List<Long> results = new ArrayList<>();
        for (int i = 0; i < expression.length(); i++) {
            char ch = expression.charAt(i);
            if (ch == '+' || ch == '-' || ch == '*') {
                List<Long> left = solve(expression.substring(0, i), memo);
                List<Long> right = solve(expression.substring(i + 1), memo);
                for (long l : left) {
                    for (long r : right) {
                        switch (ch) {
                            case '+': results.add(l + r); break;
                            case '-': results.add(l - r); break;
                            case '*': results.add(l * r); break;
                        }
                    }
                }
            }
        }

        memo.put(expression, results);
        return results;
    }

    private boolean isNumber(String s) {
        for (char c : s.toCharArray()) {
            if (!Character.isDigit(c)) {
                return false;
            }
        }
        return true;
    }
}
