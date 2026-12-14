class Solution {
    public int candy(int[] ratings) {
        if (ratings.length == 0) return 0;

        int total = 1;
        int rise = 0, fall = 0, peak = 0;
        for (int i = 1; i < ratings.length; i++) {
            if (ratings[i] > ratings[i - 1]) {
                rise++;
                peak = rise;
                fall = 0;
                total += rise + 1;
            } else if (ratings[i] == ratings[i - 1]) {
                rise = fall = peak = 0;
                total++;
            } else {
                rise = 0;
                fall++;
                total += fall;
                if (fall > peak) total++;
            }
        }
        return total;
    }
}
