import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Deque;
import java.util.List;

class Solution {
    public boolean canFinish(int numCourses, int[][] prerequisites) {
        List<List<Integer>> next = new ArrayList<>();
        for (int i = 0; i < numCourses; i++) next.add(new ArrayList<>());
        int[] pending = new int[numCourses];
        for (int[] edge : prerequisites) {
            next.get(edge[1]).add(edge[0]);
            pending[edge[0]]++;
        }

        Deque<Integer> ready = new ArrayDeque<>();
        for (int i = 0; i < numCourses; i++) {
            if (pending[i] == 0) ready.add(i);
        }
        int completed = 0;
        while (!ready.isEmpty()) {
            int course = ready.remove();
            completed++;
            for (int after : next.get(course)) {
                if (--pending[after] == 0) ready.add(after);
            }
        }
        return completed == numCourses;
    }
}
