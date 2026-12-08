class FileSystem:
    def __init__(self):
        self.values: dict[str, int] = {}

    def createPath(self, path: str, value: int) -> bool:
        if not path.startswith("/") or path.endswith("/") or "//" in path:
            return False
        parent, _, _ = path.rpartition("/")
        if path in self.values or (parent and parent not in self.values):
            return False

        self.values[path] = value
        return True

    def get(self, path: str) -> int:
        return self.values.get(path, -1)
