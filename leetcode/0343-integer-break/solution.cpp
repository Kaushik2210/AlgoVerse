class Solution {
public:
    int integerBreak(int n) {
        if (n <= 3) return n - 1;

        int exponent = n / 3;
        int remainder = n % 3;
        int result = 1;
        if (remainder == 1) {
            exponent--;
            result = 4;
        } else if (remainder == 2) {
            result = 2;
        }

        long long factor = 3;
        while (exponent > 0) {
            if ((exponent & 1) != 0) result = static_cast<int>(result * factor);
            exponent >>= 1;
            if (exponent > 0) factor *= factor;
        }
        return result;
    }
};
