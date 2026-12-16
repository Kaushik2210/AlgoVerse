import java.util.ArrayList;
import java.util.List;

class Solution {
    public List<String> restoreIpAddresses(String s) {
        List<String> result = new ArrayList<>();
        search(s, 0, 4, new StringBuilder(), result);
        return result;
    }

    private void search(String s, int start, int slots, StringBuilder ip, List<String> result) {
        int remaining = s.length() - start;
        if (remaining < slots || remaining > 3 * slots) return;
        if (slots == 0) {
            result.add(ip.toString());
            return;
        }

        int shortest = Math.max(1, remaining - 3 * (slots - 1));
        int longest = Math.min(3, remaining - (slots - 1));
        if (s.charAt(start) == '0') longest = 1;
        int prefix = ip.length();
        int segment = 0;
        for (int width = 1; width <= longest; width++) {
            segment = 10 * segment + (s.charAt(start + width - 1) - '0');
            if (segment > 255) break;
            if (width < shortest) continue;
            if (prefix > 0) ip.append('.');
            ip.append(s, start, start + width);
            search(s, start + width, slots - 1, ip, result);
            ip.setLength(prefix);
        }
    }
}
