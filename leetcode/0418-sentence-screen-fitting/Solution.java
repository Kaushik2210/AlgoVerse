import java.util.Arrays;

class Solution {
    public int wordsTyping(String[] sentence, int rows, int cols) {
        String repeated = String.join(" ", sentence) + " ";
        int len = repeated.length();
        int[] shift = new int[len];
        for (int i = 0; i < len; i++) {
            if (repeated.charAt(i) == ' ') shift[i] = 1;
            else if (i > 0 && repeated.charAt(i - 1) != ' ') shift[i] = shift[i - 1] - 1;
        }

        int[] seenRow = new int[len];
        Arrays.fill(seenRow, -1);
        long[] seenPosition = new long[len];
        long position = 0;
        int row = 0;
        while (row < rows) {
            int offset = (int) (position % len);
            if (seenRow[offset] >= 0) {
                int period = row - seenRow[offset];
                int cycles = (rows - row) / period;
                if (cycles > 0) {
                    row += cycles * period;
                    position += cycles * (position - seenPosition[offset]);
                    continue;
                }
            } else {
                seenRow[offset] = row;
                seenPosition[offset] = position;
            }
            long end = position + cols;
            position = end + shift[(int) (end % len)];
            row++;
        }
        return (int) (position / len);
    }
}
