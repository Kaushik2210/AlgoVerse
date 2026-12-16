#include <string>
#include <vector>
#include <unordered_map>
#include <utility>
using namespace std;

class Solution {
public:
    vector<int> diffWaysToCompute(string expression) {
        unordered_map<string, vector<long long>> memo;
        const auto& values = solve(expression, memo);
        return vector<int>(values.begin(), values.end());
    }

private:
    const vector<long long>& solve(const string& expr,
                                  unordered_map<string, vector<long long>>& memo) {
        auto it = memo.find(expr);
        if (it != memo.end()) {
            return it->second;
        }

        if (isNumber(expr)) {
            return memo.emplace(expr, vector<long long>{stoll(expr)}).first->second;
        }

        vector<long long> results;
        for (size_t i = 0; i < expr.size(); i++) {
            char ch = expr[i];
            if (ch == '+' || ch == '-' || ch == '*') {
                const auto& left = solve(expr.substr(0, i), memo);
                const auto& right = solve(expr.substr(i + 1), memo);
                for (long long l : left) {
                    for (long long r : right) {
                        if (ch == '+') results.push_back(l + r);
                        else if (ch == '-') results.push_back(l - r);
                        else results.push_back(l * r);
                    }
                }
            }
        }

        return memo.emplace(expr, std::move(results)).first->second;
    }

    bool isNumber(const string& s) {
        for (char c : s) {
            if (c < '0' || c > '9') return false;
        }
        return true;
    }
};
