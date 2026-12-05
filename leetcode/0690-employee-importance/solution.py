"""
Definition for Employee.
class Employee:
    def __init__(self, id: int, importance: int, subordinates: List[int]):
        self.id = id
        self.importance = importance
        self.subordinates = subordinates
"""

from typing import List


class Solution:
    def getImportance(self, employees: List['Employee'], id: int) -> int:
        by_id = {employee.id: employee for employee in employees}

        total = 0
        stack = [id]
        while stack:
            employee = by_id[stack.pop()]
            total += employee.importance
            stack.extend(employee.subordinates)
        return total
