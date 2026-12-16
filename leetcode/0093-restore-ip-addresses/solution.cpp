#include <algorithm>
#include <string>
#include <vector>

class Solution {
    void search(const std::string& s, int start, int slots, std::string& ip,
                std::vector<std::string>& result) {
        int remaining = static_cast<int>(s.size()) - start;
        if (remaining < slots || remaining > 3 * slots) return;
        if (slots == 0) {
            result.push_back(ip);
            return;
        }

        int shortest = std::max(1, remaining - 3 * (slots - 1));
        int longest = std::min(3, remaining - (slots - 1));
        if (s[start] == '0') longest = 1;
        std::size_t prefix = ip.size();
        int segment = 0;
        for (int width = 1; width <= longest; width++) {
            segment = 10 * segment + (s[start + width - 1] - '0');
            if (segment > 255) break;
            if (width < shortest) continue;
            if (prefix > 0) ip += '.';
            ip.append(s, start, width);
            search(s, start + width, slots - 1, ip, result);
            ip.resize(prefix);
        }
    }

public:
    std::vector<std::string> restoreIpAddresses(const std::string& s) {
        std::vector<std::string> result;
        std::string ip;
        search(s, 0, 4, ip, result);
        return result;
    }
};
