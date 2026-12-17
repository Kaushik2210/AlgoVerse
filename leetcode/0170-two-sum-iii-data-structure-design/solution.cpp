#include <unordered_map>
#include <climits>
using namespace std;

class TwoSum {
public:
    TwoSum() {}

    void add(int number) {
        counts[number]++;
    }

    bool find(int value) {
        for (auto& [k, cnt] : counts) {
            long long complement = static_cast<long long>(value) - k;
            if (complement < INT_MIN || complement > INT_MAX) continue;
            if (complement == k) {
                if (cnt > 1) return true;
            } else if (counts.count(static_cast<int>(complement))) {
                return true;
            }
        }
        return false;
    }

private:
    unordered_map<int, int> counts;
};

/**
 * Your TwoSum object will be instantiated and called as such:
 * TwoSum* obj = new TwoSum();
 * obj->add(number);
 * bool param_2 = obj->find(value);
 */
