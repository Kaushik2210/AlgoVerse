#include <algorithm>
#include <iterator>
#include <map>

class RangeModule {
    std::map<int, int> intervals;

public:
    void addRange(int left, int right) {
        auto next = intervals.lower_bound(left);
        if (next != intervals.begin()) {
            auto previous = std::prev(next);
            if (previous->second >= left) next = previous;
        }
        while (next != intervals.end() && next->first <= right) {
            left = std::min(left, next->first);
            right = std::max(right, next->second);
            next = intervals.erase(next);
        }
        intervals.emplace_hint(next, left, right);
    }

    bool queryRange(int left, int right) {
        auto next = intervals.upper_bound(left);
        return next != intervals.begin() && std::prev(next)->second >= right;
    }

    void removeRange(int left, int right) {
        auto next = intervals.lower_bound(left);
        if (next != intervals.begin()) {
            auto previous = std::prev(next);
            if (previous->second > left) next = previous;
        }
        while (next != intervals.end() && next->first < right) {
            auto [start, end] = *next;
            next = intervals.erase(next);
            if (start < left) intervals.emplace_hint(next, start, left);
            if (end > right) {
                intervals.emplace_hint(next, right, end);
                break;
            }
        }
    }
};
