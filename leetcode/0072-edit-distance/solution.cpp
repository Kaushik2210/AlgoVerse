#include <algorithm>
#include <numeric>
#include <string>
#include <vector>

class Solution {
public:
    int minDistance(const std::string& word1, const std::string& word2) {
        if (word1.size() < word2.size()) return minDistance(word2, word1);

        std::vector<int> distance(word2.size() + 1);
        std::iota(distance.begin(), distance.end(), 0);
        for (std::size_t i = 1; i <= word1.size(); i++) {
            int diagonal = distance[0];
            distance[0] = static_cast<int>(i);
            for (std::size_t j = 1; j < distance.size(); j++) {
                int above = distance[j];
                if (word1[i - 1] == word2[j - 1]) {
                    distance[j] = diagonal;
                } else {
                    distance[j] = 1 + std::min({diagonal, above, distance[j - 1]});
                }
                diagonal = above;
            }
        }
        return distance.back();
    }
};
