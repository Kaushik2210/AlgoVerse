from typing import Dict, List


class TrieNode:
    def __init__(self):
        self.children: Dict[str, 'TrieNode'] = {}
        self.top: List[str] = []


class AutocompleteSystem:
    def __init__(self, sentences: List[str], times: List[int]):
        self.root = TrieNode()
        self.freq: Dict[str, int] = {}
        for sentence, time in zip(sentences, times):
            self.freq[sentence] = time
            self._refresh_prefixes(sentence)

        self.current_prefix: List[str] = []
        self.current_node = self.root
        self.fell_off = False

    def _refresh_prefixes(self, sentence: str) -> None:
        node = self.root
        for ch in sentence:
            if ch not in node.children:
                node.children[ch] = TrieNode()
            node = node.children[ch]
            # Only this sentence can gain rank. Other top candidates keep their scores.
            if sentence not in node.top:
                node.top.append(sentence)
            node.top.sort(key=lambda candidate: (-self.freq[candidate], candidate))
            if len(node.top) > 3:
                node.top.pop()

    def input(self, c: str) -> List[str]:
        if c == '#':
            sentence = "".join(self.current_prefix)
            self.freq[sentence] = self.freq.get(sentence, 0) + 1
            self._refresh_prefixes(sentence)
            self.current_prefix.clear()
            self.current_node = self.root
            self.fell_off = False
            return []

        self.current_prefix.append(c)
        if self.fell_off:
            return []

        if c not in self.current_node.children:
            self.fell_off = True
            return []

        self.current_node = self.current_node.children[c]
        return self.current_node.top.copy()
