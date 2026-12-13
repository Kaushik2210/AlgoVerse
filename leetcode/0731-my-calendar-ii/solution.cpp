#include <algorithm>
#include <memory>

class MyCalendarTwo {
    static constexpr int LIMIT = 1'000'000'000;

    struct Node {
        int cover = 0, maximum = 0;
        std::unique_ptr<Node> left, right;
    };
    Node root;

    void update(Node& node, int low, int high, int start, int end, int delta) {
        if (start <= low && high <= end) {
            node.cover += delta;
            node.maximum += delta;
            return;
        }
        int mid = low + (high - low) / 2;
        if (start < mid) {
            if (!node.left) node.left = std::make_unique<Node>();
            update(*node.left, low, mid, start, end, delta);
        }
        if (end > mid) {
            if (!node.right) node.right = std::make_unique<Node>();
            update(*node.right, mid, high, start, end, delta);
        }
        node.maximum = node.cover + std::max(node.left ? node.left->maximum : 0,
                                             node.right ? node.right->maximum : 0);
    }

public:
    bool book(int start, int end) {
        update(root, 0, LIMIT, start, end, 1);
        if (root.maximum <= 2) return true;
        update(root, 0, LIMIT, start, end, -1);
        return false;
    }
};
