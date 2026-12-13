#include <utility>
#include <vector>
#include <random>
using namespace std;

class Solution {
    std::mt19937 generator{std::random_device{}()};

public:
    Solution(vector<int>& nums) : original(nums), array(nums) {}

    vector<int> reset() {
        array = original;
        return array;
    }

    vector<int> shuffle() {
        array = original;
        for (int i = (int)array.size() - 1; i > 0; i--) {
            int j = uniform_int_distribution<int>(0, i)(generator);
            swap(array[i], array[j]);
        }
        return array;
    }

private:
    vector<int> original;
    vector<int> array;
};

/**
 * Your Solution object will be instantiated and called as such:
 * Solution* obj = new Solution(nums);
 * vector<int> param_1 = obj->reset();
 * vector<int> param_2 = obj->shuffle();
 */
