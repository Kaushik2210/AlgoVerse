class Solution:
    def numTrees(self, n: int) -> int:
        catalan = 1
        for nodes in range(1, n + 1):
            catalan = catalan * (4 * nodes - 2) // (nodes + 1)
        return catalan
