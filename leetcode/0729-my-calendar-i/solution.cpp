#include <iterator>
#include <map>

class MyCalendar {
    std::map<int, int> events;

public:
    bool book(int start, int end) {
        auto next = events.lower_bound(start);
        if (next != events.end() && next->first < end) return false;
        if (next != events.begin() && std::prev(next)->second > start) return false;
        events.emplace_hint(next, start, end);
        return true;
    }
};
