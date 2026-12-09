#include <set>
#include <vector>
#include <utility>
using namespace std;

/**
 * // This is the robot's control interface.
 * // You should not implement it, or speculate about its implementation
 * class Robot {
 *   public:
 *     // Returns true if the cell in front is open and robot moves into the cell.
 *     // Returns false if the cell in front is blocked and robot stays in the current cell.
 *     bool move();
 *
 *     // Robot will stay in the same cell after calling turnLeft/turnRight.
 *     // Each turn will be 90 degrees.
 *     void turnLeft();
 *     void turnRight();
 *
 *     // Clean the current cell.
 *     void clean();
 * };
 */

class Solution {
    struct Frame {
        int row, col, heading, attempted;
    };

    static void goBack(Robot& robot) {
        robot.turnRight();
        robot.turnRight();
        robot.move();
        robot.turnRight();
        robot.turnRight();
    }

public:
    void cleanRoom(Robot& robot) {
        const int dr[] = {-1, 0, 1, 0};
        const int dc[] = {0, 1, 0, -1};
        set<pair<int, int>> visited{{0, 0}};
        vector<Frame> stack{{0, 0, 0, 0}};
        robot.clean();

        while (!stack.empty()) {
            Frame& frame = stack.back();
            if (frame.attempted == 4) {
                stack.pop_back();
                if (!stack.empty()) {
                    goBack(robot);
                    robot.turnRight();
                }
                continue;
            }

            int heading = (frame.heading + frame.attempted++) % 4;
            int row = frame.row + dr[heading];
            int col = frame.col + dc[heading];
            if (!visited.count({row, col}) && robot.move()) {
                visited.insert({row, col});
                robot.clean();
                stack.push_back({row, col, heading, 0});
            } else {
                robot.turnRight();
            }
        }
    }
};
