#include <iterator>
#include <set>
#include <tuple>

class ExamRoom {
    // Negative distance sorts larger gaps first; the next key breaks seat ties.
    using Gap = std::tuple<int, int, int, int>;
    int n;
    std::set<int> occupied;
    std::set<Gap> gaps;

    Gap gap(int left, int right) const {
        if (left == -1) return {-right, 0, left, right};
        if (right == n) return {left - (n - 1), n - 1, left, right};
        int distance = (right - left) / 2;
        return {-distance, left + distance, left, right};
    }

    void addGap(int left, int right) {
        if (right - left > 1) gaps.insert(gap(left, right));
    }

    void removeGap(int left, int right) {
        if (right - left > 1) gaps.erase(gap(left, right));
    }

public:
    ExamRoom(int n) : n(n) {
        addGap(-1, n);
    }

    int seat() {
        auto best = gaps.begin();
        auto [distance, seat, left, right] = *best;
        gaps.erase(best);
        occupied.insert(seat);
        addGap(left, seat);
        addGap(seat, right);
        return seat;
    }

    void leave(int p) {
        auto current = occupied.find(p);
        auto next = std::next(current);
        int left = current == occupied.begin() ? -1 : *std::prev(current);
        int right = next == occupied.end() ? n : *next;
        removeGap(left, p);
        removeGap(p, right);
        occupied.erase(current);
        addGap(left, right);
    }
};
