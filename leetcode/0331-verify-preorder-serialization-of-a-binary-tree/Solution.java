class Solution {
    public boolean isValidSerialization(String preorder) {
        int slots = 1, i = 0;
        while (i < preorder.length()) {
            if (slots == 0) return false;
            slots--;
            if (preorder.charAt(i) == '#') {
                i++;
            } else {
                if (preorder.charAt(i) == '-') i++;
                int start = i;
                while (i < preorder.length() && preorder.charAt(i) >= '0'
                        && preorder.charAt(i) <= '9') i++;
                if (start == i) return false;
                slots += 2;
            }
            if (i < preorder.length()) {
                if (preorder.charAt(i++) != ',' || i == preorder.length()) return false;
            }
        }
        return slots == 0;
    }
}
