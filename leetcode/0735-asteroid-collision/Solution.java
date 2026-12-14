import java.util.Arrays;

class Solution {
    public int[] asteroidCollision(int[] asteroids) {
        int[] stack = new int[asteroids.length];
        int size = 0;
        for (int asteroid : asteroids) {
            boolean survives = true;
            while (survives && asteroid < 0 && size > 0 && stack[size - 1] > 0) {
                long incoming = -(long) asteroid;
                int top = stack[size - 1];
                if (top <= incoming) size--;
                if (top >= incoming) survives = false;
            }
            if (survives) stack[size++] = asteroid;
        }
        return Arrays.copyOf(stack, size);
    }
}
