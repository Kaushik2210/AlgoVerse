from typing import List


# """
# This is the interface that allows for creating nested lists.
# You should not implement it, or speculate about its implementation
# """
# class NestedInteger:
#     def isInteger(self) -> bool:
#         """
#         @return True if this NestedInteger holds a single integer, rather than a nested list.
#         """
#
#     def getInteger(self) -> int:
#         """
#         @return the single integer that this NestedInteger holds, if it holds a single integer
#         Return None if this NestedInteger holds a nested list
#         """
#
#     def getList(self) -> [NestedInteger]:
#         """
#         @return the nested list that this NestedInteger holds, if it holds a nested list
#         Return None if this NestedInteger holds a single integer
#         """


class Solution:
    def depthSumInverse(self, nestedList: List['NestedInteger']) -> int:
        total = 0
        depth_weighted_total = 0
        deepest = 0
        stack = [iter(nestedList)]

        while stack:
            item = next(stack[-1], None)
            if item is None:
                stack.pop()
            elif item.isInteger():
                depth = len(stack)
                value = item.getInteger()
                deepest = max(deepest, depth)
                total += value
                depth_weighted_total += value * depth
            else:
                stack.append(iter(item.getList()))

        return (deepest + 1) * total - depth_weighted_total
