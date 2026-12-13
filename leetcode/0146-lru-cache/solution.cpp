#include <list>
#include <unordered_map>

class LRUCache {
    struct Entry {
        int key, value;
    };
    int capacity;
    std::list<Entry> entries;
    std::unordered_map<int, std::list<Entry>::iterator> byKey;

public:
    explicit LRUCache(int capacity) : capacity(capacity) {}
    LRUCache(const LRUCache&) = delete;
    LRUCache& operator=(const LRUCache&) = delete;

    int get(int key) {
        auto it = byKey.find(key);
        if (it == byKey.end()) return -1;
        entries.splice(entries.begin(), entries, it->second);
        return it->second->value;
    }

    void put(int key, int value) {
        if (capacity <= 0) return;
        auto it = byKey.find(key);
        if (it != byKey.end()) {
            it->second->value = value;
            entries.splice(entries.begin(), entries, it->second);
            return;
        }
        if (entries.size() == static_cast<std::size_t>(capacity)) {
            byKey.erase(entries.back().key);
            entries.pop_back();
        }
        entries.push_front({key, value});
        byKey.emplace(key, entries.begin());
    }
};

/**
 * Your LRUCache object will be instantiated and called as such:
 * LRUCache* obj = new LRUCache(capacity);
 * int param_1 = obj->get(key);
 * obj->put(key,value);
 */
