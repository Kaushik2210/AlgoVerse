#include <string>
#include <vector>

class Solution {
public:
    int wordsTyping(std::vector<std::string>& sentence, int rows, int cols) {
        std::string repeated;
        for (const auto& word : sentence) {
            repeated += word;
            repeated += ' ';
        }
        int len = static_cast<int>(repeated.size());
        std::vector<int> shift(len);
        for (int i = 0; i < len; i++) {
            if (repeated[i] == ' ') shift[i] = 1;
            else if (i > 0 && repeated[i - 1] != ' ') shift[i] = shift[i - 1] - 1;
        }

        std::vector<int> seenRow(len, -1);
        std::vector<long long> seenPosition(len);
        long long position = 0;
        int row = 0;
        while (row < rows) {
            int offset = static_cast<int>(position % len);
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
            long long end = position + cols;
            position = end + shift[end % len];
            row++;
        }
        return static_cast<int>(position / len);
    }
};
