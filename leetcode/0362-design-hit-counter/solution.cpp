#include <deque>

class HitCounter {
    static constexpr int window = 300;
    struct Entry {
        int timestamp;
        int count;
    };

    std::deque<Entry> hits;
    int total = 0;

    void expire(int timestamp) {
        long long cutoff = static_cast<long long>(timestamp) - window;
        while (!hits.empty() && hits.front().timestamp <= cutoff) {
            total -= hits.front().count;
            hits.pop_front();
        }
    }

public:
    void hit(int timestamp) {
        expire(timestamp);
        if (!hits.empty() && hits.back().timestamp == timestamp) {
            hits.back().count++;
        } else {
            hits.push_back({timestamp, 1});
        }
        total++;
    }

    int getHits(int timestamp) {
        expire(timestamp);
        return total;
    }
};
