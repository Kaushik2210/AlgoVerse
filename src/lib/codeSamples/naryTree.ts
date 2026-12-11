import type { CodeSamples } from "./types";
import { NARY_CODE, type NaryOp } from "@/lib/algorithms/naryTree";

export const NARY_CODE_SAMPLES: Record<NaryOp, CodeSamples> = {
  preorder: {
    js: NARY_CODE.preorder,
    python: `def preorder(root, out=None):
    if out is None:
        out = []
    if not root:
        return out
    out.append(root.value)
    for child in root.children:
        preorder(child, out)
    return out`,
    java: `static List<Integer> preorder(Node root, List<Integer> out) {
    if (root == null) return out;
    out.add(root.value);
    for (Node child : root.children) {
        preorder(child, out);
    }
    return out;
}`,
    cpp: `void preorder(Node* root, vector<int>& out) {
    if (!root) return;
    out.push_back(root->value);
    for (Node* child : root->children) {
        preorder(child, out);
    }
}`,
  },
  postorder: {
    js: NARY_CODE.postorder,
    python: `def postorder(root, out=None):
    if out is None:
        out = []
    if not root:
        return out
    for child in root.children:
        postorder(child, out)
    out.append(root.value)
    return out`,
    java: `static List<Integer> postorder(Node root, List<Integer> out) {
    if (root == null) return out;
    for (Node child : root.children) postorder(child, out);
    out.add(root.value);
    return out;
}`,
    cpp: `void postorder(Node* root, vector<int>& out) {
    if (!root) return;
    for (Node* child : root->children) postorder(child, out);
    out.push_back(root->value);
}`,
  },
  levelOrder: {
    js: NARY_CODE.levelOrder,
    python: `from collections import deque

def level_order(root):
    queue = deque([root] if root else [])
    out = []
    while queue:
        node = queue.popleft()
        out.append(node.value)
        queue.extend(node.children)
    return out`,
    java: `static List<Integer> levelOrder(Node root) {
    Deque<Node> queue = new ArrayDeque<>();
    if (root != null) queue.add(root);
    List<Integer> out = new ArrayList<>();
    while (!queue.isEmpty()) {
        Node node = queue.poll();
        out.add(node.value);
        queue.addAll(node.children);
    }
    return out;
}`,
    cpp: `vector<int> levelOrder(Node* root) {
    queue<Node*> q;
    if (root) q.push(root);
    vector<int> out;
    while (!q.empty()) {
        Node* node = q.front(); q.pop();
        out.push_back(node->value);
        for (Node* child : node->children) q.push(child);
    }
    return out;
}`,
  },
};
