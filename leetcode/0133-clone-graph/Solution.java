import java.util.ArrayDeque;
import java.util.Deque;
import java.util.HashMap;
import java.util.Map;

class Solution {
    public Node cloneGraph(Node node) {
        if (node == null) return null;

        Map<Node, Node> copies = new HashMap<>();
        copies.put(node, new Node(node.val));
        Deque<Node> pending = new ArrayDeque<>();
        pending.push(node);
        while (!pending.isEmpty()) {
            Node original = pending.pop();
            Node copy = copies.get(original);
            for (Node neighbor : original.neighbors) {
                Node neighborCopy = copies.get(neighbor);
                if (neighborCopy == null) {
                    neighborCopy = new Node(neighbor.val);
                    copies.put(neighbor, neighborCopy);
                    pending.push(neighbor);
                }
                copy.neighbors.add(neighborCopy);
            }
        }
        return copies.get(node);
    }
}
