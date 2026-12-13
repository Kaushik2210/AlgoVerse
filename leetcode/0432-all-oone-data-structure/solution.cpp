#include <iterator>
#include <list>
#include <string>
#include <unordered_map>
#include <unordered_set>

class AllOne {
    struct Bucket {
        int count;
        std::unordered_set<std::string> keys;
    };

    std::list<Bucket> buckets;
    std::unordered_map<std::string, std::list<Bucket>::iterator> locations;

public:
    void inc(const std::string& key) {
        auto entry = locations.find(key);
        if (entry == locations.end()) {
            if (buckets.empty() || buckets.front().count != 1) buckets.push_front({1, {}});
            buckets.front().keys.insert(key);
            locations.emplace(key, buckets.begin());
            return;
        }

        auto current = entry->second;
        auto next = std::next(current);
        if (next == buckets.end() || next->count != current->count + 1) {
            next = buckets.insert(next, {current->count + 1, {}});
        }
        next->keys.insert(key);
        entry->second = next;
        current->keys.erase(key);
        if (current->keys.empty()) buckets.erase(current);
    }

    void dec(const std::string& key) {
        auto entry = locations.find(key);
        if (entry == locations.end()) return;
        auto current = entry->second;
        if (current->count == 1) {
            locations.erase(entry);
        } else {
            auto previous = current;
            if (current != buckets.begin()) previous = std::prev(current);
            if (previous == current || previous->count != current->count - 1) {
                previous = buckets.insert(current, {current->count - 1, {}});
            }
            previous->keys.insert(key);
            entry->second = previous;
        }

        current->keys.erase(key);
        if (current->keys.empty()) buckets.erase(current);
    }

    std::string getMaxKey() const {
        return buckets.empty() ? "" : *buckets.back().keys.begin();
    }

    std::string getMinKey() const {
        return buckets.empty() ? "" : *buckets.front().keys.begin();
    }
};
