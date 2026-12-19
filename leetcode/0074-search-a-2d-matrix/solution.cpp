#include <vector>
using namespace std;

class Solution {
public:
    bool searchMatrix(vector<vector<int>>& matrix, int target) {
        int rows = static_cast<int>(matrix.size());
        int cols = static_cast<int>(matrix[0].size());
        int left = 0, right = rows * cols;
        while (left < right) {
            int mid = left + (right - left) / 2;
            int value = matrix[mid / cols][mid % cols];
            if (value < target) {
                left = mid + 1;
            } else {
                right = mid;
            }
        }
        return left < rows * cols && matrix[left / cols][left % cols] == target;
    }
};
