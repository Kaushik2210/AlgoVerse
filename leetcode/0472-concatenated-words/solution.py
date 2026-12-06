from typing import List


class TrieNode:
    __slots__ = ("children", "is_word")

    def __init__(self):
        self.children: dict[str, TrieNode] = {}
        self.is_word = False


class Solution:
    def findAllConcatenatedWordsInADict(self, words: List[str]) -> List[str]:
        root = TrieNode()
        for word in words:
            node = root
            for char in word:
                child = node.children.get(char)
                if child is None:
                    child = TrieNode()
                    node.children[char] = child
                node = child
            node.is_word = True

        def can_build(word: str) -> bool:
            length = len(word)
            reachable = [False] * (length + 1)
            reachable[0] = True

            for start in range(length):
                if not reachable[start]:
                    continue
                node = root
                for end in range(start, length):
                    child = node.children.get(word[end])
                    if child is None:
                        break
                    node = child
                    if node.is_word:
                        next_start = end + 1
                        if next_start == length and start != 0:
                            return True
                        reachable[next_start] = True

            return False

        return [word for word in words if can_build(word)]
