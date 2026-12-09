from math import isqrt


class Solution:
    def superpalindromesInRange(self, left: str, right: str) -> int:
        low, high = int(left), int(right)
        max_root = isqrt(high)
        seed_limit = 10 ** ((len(str(max_root)) + 1) // 2)
        count = 0

        for odd_length in (True, False):
            for seed in range(1, seed_limit):
                digits = str(seed)
                half = digits[:-1] if odd_length else digits
                root = int(digits + half[::-1])
                if root > max_root:
                    break

                square = root * root
                if square >= low:
                    text = str(square)
                    if text == text[::-1]:
                        count += 1

        return count
