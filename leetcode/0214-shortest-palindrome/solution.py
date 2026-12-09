class Solution:
    def shortestPalindrome(self, s: str) -> str:
        if not s:
            return s

        failure = [0] * len(s)
        for i in range(1, len(s)):
            length = failure[i - 1]
            while length and s[length] != s[i]:
                length = failure[length - 1]
            if s[length] == s[i]:
                length += 1
            failure[i] = length

        matched = 0
        for char in reversed(s):
            while matched and s[matched] != char:
                matched = failure[matched - 1]
            if s[matched] == char:
                matched += 1

        return s[matched:][::-1] + s
