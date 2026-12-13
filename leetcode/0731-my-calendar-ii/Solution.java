class MyCalendarTwo {
    private static final int LIMIT = 1_000_000_000;

    private static class Node {
        int cover, maximum;
        Node left, right;
    }

    private final Node root = new Node();

    public boolean book(int start, int end) {
        update(root, 0, LIMIT, start, end, 1);
        if (root.maximum <= 2) return true;
        update(root, 0, LIMIT, start, end, -1);
        return false;
    }

    private void update(Node node, int low, int high, int start, int end, int delta) {
        if (start <= low && high <= end) {
            node.cover += delta;
            node.maximum += delta;
            return;
        }
        int mid = low + (high - low) / 2;
        if (start < mid) {
            if (node.left == null) node.left = new Node();
            update(node.left, low, mid, start, end, delta);
        }
        if (end > mid) {
            if (node.right == null) node.right = new Node();
            update(node.right, mid, high, start, end, delta);
        }
        node.maximum = node.cover + Math.max(node.left == null ? 0 : node.left.maximum,
                                             node.right == null ? 0 : node.right.maximum);
    }
}
