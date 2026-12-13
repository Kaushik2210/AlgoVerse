#include <utility>
#include <unordered_map>
#include <string>
#include <vector>
#include <sstream>
using namespace std;

class Excel {
    vector<vector<int>> mat;
    // Row and column encode as row * 32 + column; width is at most 26.
    unordered_map<int, unordered_map<int, int>> formulas;

    static int key(int row, int col) { return row * 32 + col; }

    pair<int, int> parseCell(const string& s) {
        int col = s[0] - 'A';
        int row = stoi(s.substr(1));
        return {row, col};
    }

    int getValue(int cell, unordered_map<int, int>& memo) {
        auto saved = memo.find(cell);
        if (saved != memo.end()) return saved->second;
        auto formula = formulas.find(cell);
        int total = 0;
        if (formula == formulas.end()) {
            total = mat[cell / 32][cell % 32];
        } else {
            for (const auto& [reference, count] : formula->second) {
                total += count * getValue(reference, memo);
            }
        }
        memo.emplace(cell, total);
        return total;
    }

public:
    Excel(int height, char width) {
        int w = width - 'A' + 1;
        mat.assign(height + 1, vector<int>(w, 0));
    }

    void set(int row, char column, int val) {
        int col = column - 'A';
        formulas.erase(key(row, col));
        mat[row][col] = val;
    }

    int get(int row, char column) {
        int col = column - 'A';
        unordered_map<int, int> memo;
        return getValue(key(row, col), memo);
    }

    int sum(int row, char column, vector<string> numbers) {
        int col = column - 'A';
        unordered_map<int, int> cells;
        for (const string& token : numbers) {
            size_t colonPos = token.find(':');
            if (colonPos != string::npos) {
                auto topLeft = parseCell(token.substr(0, colonPos));
                auto bottomRight = parseCell(token.substr(colonPos + 1));
                for (int r = topLeft.first; r <= bottomRight.first; r++) {
                    for (int c = topLeft.second; c <= bottomRight.second; c++) {
                        ++cells[key(r, c)];
                    }
                }
            } else {
                auto [r, c] = parseCell(token);
                ++cells[key(r, c)];
            }
        }
        formulas[key(row, col)] = std::move(cells);
        unordered_map<int, int> memo;
        return getValue(key(row, col), memo);
    }
};

/**
 * Your Excel object will be instantiated and called as such:
 * Excel* obj = new Excel(height, width);
 * obj->set(row,column,val);
 * int param_2 = obj->get(row,column);
 * int param_3 = obj->sum(row,column,numbers);
 */
