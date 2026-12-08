from typing import List


class Solution:
    def readBinaryWatch(self, turnedOn: int) -> List[str]:
        result = []
        for h in range(12):
            hour_bits = h.bit_count()
            for m in range(60):
                if hour_bits + m.bit_count() == turnedOn:
                    result.append(f"{h}:{m:02d}")
        return result
