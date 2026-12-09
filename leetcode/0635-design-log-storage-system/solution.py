from typing import List


class LogSystem:
    PREFIX_LENGTH = {"Year": 4, "Month": 7, "Day": 10, "Hour": 13, "Minute": 16, "Second": 19}

    def __init__(self):
        self.logs = []

    def put(self, id: int, timestamp: str) -> None:
        self.logs.append((id, timestamp))

    def retrieve(self, start: str, end: str, granularity: str) -> List[int]:
        length = self.PREFIX_LENGTH[granularity]
        low, high = start[:length], end[:length]
        return [log_id for log_id, timestamp in self.logs if low <= timestamp[:length] <= high]
