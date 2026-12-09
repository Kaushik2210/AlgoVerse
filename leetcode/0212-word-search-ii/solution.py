from collections import Counter
from typing import List, Optional


class TrieNode:
    __slots__ = ("children", "word")

    def __init__(self):
        self.children = {}
        self.word: Optional[str] = None


class Solution:
    def findWords(self, board: List[List[str]], words: List[str]) -> List[str]:
        available = Counter(letter for row in board for letter in row)
        root = TrieNode()
        for word in words:
            if any(count > available[letter] for letter, count in Counter(word).items()):
                continue
            node = root
            for ch in word:
                if ch not in node.children:
                    node.children[ch] = TrieNode()
                node = node.children[ch]
            node.word = word

        rows, cols = len(board), len(board[0])
        result = []

        def dfs(r: int, c: int, node: 'TrieNode') -> None:
            ch = board[r][c]
            if ch not in node.children:
                return

            child = node.children[ch]
            if child.word is not None:
                result.append(child.word)
                child.word = None  # avoid duplicate matches

            if child.children:
                board[r][c] = '#'
                for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
                    if 0 <= nr < rows and 0 <= nc < cols and board[nr][nc] != '#':
                        dfs(nr, nc, child)
                board[r][c] = ch

            if not child.children:
                del node.children[ch]

        for r in range(rows):
            for c in range(cols):
                if not root.children:
                    return result
                dfs(r, c, root)

        return result
