# """
# This is the robot's control interface.
# You should not implement it, or speculate about its implementation
# """
# class Robot:
#     def move(self):
#         """
#         Returns true if the cell in front is open and robot moves into the cell.
#         Returns false if the cell in front is blocked and robot stays in the current cell.
#         :rtype bool
#         """
#
#     def turnLeft(self):
#         """
#         Robot will stay in the same cell after calling turnLeft/turnRight.
#         Each turn will be 90 degrees.
#         :rtype void
#         """
#
#     def turnRight(self):
#         """
#         Robot will stay in the same cell after calling turnLeft/turnRight.
#         Each turn will be 90 degrees.
#         :rtype void
#         """
#
#     def clean(self):
#         """
#         Clean the current cell.
#         :rtype void
#         """


class Solution:
    def cleanRoom(self, robot: 'Robot') -> None:
        # facing order matches clockwise turns: up, right, down, left
        directions = [(-1, 0), (0, 1), (1, 0), (0, -1)]
        visited = {(0, 0)}

        def go_back():
            robot.turnRight()
            robot.turnRight()
            robot.move()
            robot.turnRight()
            robot.turnRight()

        # A frame holds the cell, entry heading, and directions attempted.
        stack = [(0, 0, 0, 0)]
        robot.clean()

        while stack:
            row, col, heading, attempted = stack[-1]
            if attempted == 4:
                stack.pop()
                if stack:
                    go_back()
                    robot.turnRight()
                continue

            direction = (heading + attempted) % 4
            dr, dc = directions[direction]
            neighbor = (row + dr, col + dc)
            stack[-1] = (row, col, heading, attempted + 1)

            if neighbor not in visited and robot.move():
                visited.add(neighbor)
                robot.clean()
                stack.append((*neighbor, direction, 0))
            else:
                robot.turnRight()
