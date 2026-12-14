class Solution {
    public boolean checkStraightLine(int[][] coordinates) {
        int x = coordinates[0][0], y = coordinates[0][1];
        long slopeX = 0, slopeY = 0;
        for (int[] point : coordinates) {
            long dx = (long) point[0] - x, dy = (long) point[1] - y;
            if (dx == 0 && dy == 0) continue;

            long divisor = gcd(Math.abs(dx), Math.abs(dy));
            if (dx < 0 || (dx == 0 && dy < 0)) divisor = -divisor;
            dx /= divisor;
            dy /= divisor;

            if (slopeX == 0 && slopeY == 0) {
                slopeX = dx;
                slopeY = dy;
            } else if (dx != slopeX || dy != slopeY) {
                return false;
            }
        }
        return true;
    }

    private long gcd(long a, long b) {
        while (b != 0) {
            long remainder = a % b;
            a = b;
            b = remainder;
        }
        return a;
    }
}
