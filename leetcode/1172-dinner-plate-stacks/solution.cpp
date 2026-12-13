#include <set>
#include <vector>
using namespace std;

class DinnerPlates {
    int capacity;
    vector<vector<int>> stacks;
    set<int> available;

public:
    DinnerPlates(int capacity) : capacity(capacity) {}

    void push(int val) {
        int index;
        if (available.empty()) {
            index = static_cast<int>(stacks.size());
            stacks.emplace_back();
        } else {
            index = *available.begin();
        }

        auto& stack = stacks[index];
        stack.push_back(val);
        if (static_cast<int>(stack.size()) == capacity) {
            available.erase(index);
        } else {
            available.insert(index);
        }
    }

    int pop() {
        return popAtStack(static_cast<int>(stacks.size()) - 1);
    }

    int popAtStack(int index) {
        if (index < 0 || index >= static_cast<int>(stacks.size()) || stacks[index].empty()) {
            return -1;
        }

        int value = stacks[index].back();
        stacks[index].pop_back();
        available.insert(index);
        while (!stacks.empty() && stacks.back().empty()) {
            available.erase(static_cast<int>(stacks.size()) - 1);
            stacks.pop_back();
        }
        return value;
    }
};
