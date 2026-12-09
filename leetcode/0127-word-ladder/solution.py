from string import ascii_lowercase
from typing import List


class Solution:
    def ladderLength(self, beginWord: str, endWord: str, wordList: List[str]) -> int:
        unseen = set(wordList)
        if endWord not in unseen:
            return 0
        if beginWord == endWord:
            return 1

        front = {beginWord}
        back = {endWord}
        unseen.difference_update(front, back)
        length = 1

        while front and back:
            if len(front) > len(back):
                front, back = back, front

            next_front = set()
            for word in front:
                for i, original in enumerate(word):
                    prefix, suffix = word[:i], word[i + 1:]
                    for letter in ascii_lowercase:
                        if letter == original:
                            continue
                        candidate = prefix + letter + suffix
                        if candidate in back:
                            return length + 1
                        if candidate in unseen:
                            unseen.remove(candidate)
                            next_front.add(candidate)

            front = next_front
            length += 1

        return 0
