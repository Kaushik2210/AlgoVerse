import java.util.ArrayDeque;
import java.util.Deque;
import java.util.HashSet;
import java.util.Set;

/**
 * // This is the robot's control interface.
 * // You should not implement it, or speculate about its implementation
 * interface Robot {
 *     // Returns true if the cell in front is open and robot moves into the cell.
 *     // Returns false if the cell in front is blocked and robot stays in the current cell.
 *     public boolean move();
 *
 *     // Robot will stay in the same cell after calling turnLeft/turnRight.
 *     // Each turn will be 90 degrees.
 *     public void turnLeft();
 *     public void turnRight();
 *
 *     // Clean the current cell.
 *     public void clean();
 * }
 */
class Solution {
    // facing order matches clockwise turns: up, right, down, left
    private final int[][] directions = {{-1, 0}, {0, 1}, {1, 0}, {0, -1}};
    private static class Frame {
        final int row, col, heading;
        int attempted;

        Frame(int row, int col, int heading) {
            this.row = row;
            this.col = col;
            this.heading = heading;
        }
    }

    public void cleanRoom(Robot robot) {
        Set<String> visited = new HashSet<>();
        Deque<Frame> stack = new ArrayDeque<>();
        visited.add("0,0");
        stack.push(new Frame(0, 0, 0));
        robot.clean();

        while (!stack.isEmpty()) {
            Frame frame = stack.peek();
            if (frame.attempted == 4) {
                stack.pop();
                if (!stack.isEmpty()) {
                    goBack(robot);
                    robot.turnRight();
                }
                continue;
            }

            int heading = (frame.heading + frame.attempted++) % 4;
            int row = frame.row + directions[heading][0];
            int col = frame.col + directions[heading][1];
            String key = row + "," + col;
            if (!visited.contains(key) && robot.move()) {
                visited.add(key);
                robot.clean();
                stack.push(new Frame(row, col, heading));
            } else {
                robot.turnRight();
            }
        }
    }

    private void goBack(Robot robot) {
        robot.turnRight();
        robot.turnRight();
        robot.move();
        robot.turnRight();
        robot.turnRight();
    }
}
