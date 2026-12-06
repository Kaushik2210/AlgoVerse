from array import array
from collections import defaultdict
from typing import List


def _palindromic_prefixes(word: str) -> list[bool]:
    # Palindromic prefixes are the borders of word + "#" + reverse(word).
    combined = word + "#" + word[::-1]
    borders = [0] * len(combined)
    for i in range(1, len(combined)):
        length = borders[i - 1]
        while length and combined[i] != combined[length]:
            length = borders[length - 1]
        if combined[i] == combined[length]:
            length += 1
        borders[i] = length

    palindrome = [False] * (len(word) + 1)
    palindrome[0] = True
    length = borders[-1]
    while length:
        palindrome[length] = True
        length = borders[length - 1]
    return palindrome


class Solution:
    def palindromePairs(self, words: List[str]) -> List[List[int]]:
        # Each non-root node also represents the edge that enters it.
        first_child = array("i", [-1])
        next_sibling = array("i", [-1])
        labels = bytearray([0])
        terminal = defaultdict(list)
        palindrome_remainders = defaultdict(list)

        def find_child(node: int, letter: int) -> int:
            edge = first_child[node]
            while edge != -1 and labels[edge] != letter:
                edge = next_sibling[edge]
            return edge

        for index, word in enumerate(words):
            prefixes = _palindromic_prefixes(word)
            node = 0
            for remaining in range(len(word), 0, -1):
                if prefixes[remaining]:
                    palindrome_remainders[node].append(index)
                letter = ord(word[remaining - 1])
                child = find_child(node, letter)
                if child == -1:
                    child = len(labels)
                    labels.append(letter)
                    next_sibling.append(first_child[node])
                    first_child.append(-1)
                    first_child[node] = child
                node = child
            terminal[node].append(index)
            palindrome_remainders[node].append(index)

        result = []
        for index, word in enumerate(words):
            suffixes = _palindromic_prefixes(word[::-1])
            node = 0
            for offset, letter in enumerate(word):
                if suffixes[len(word) - offset]:
                    for partner in terminal.get(node, ()):
                        if partner != index:
                            result.append([index, partner])
                node = find_child(node, ord(letter))
                if node == -1:
                    break
            else:
                for partner in palindrome_remainders.get(node, ()):
                    if partner != index:
                        result.append([index, partner])
        return result
