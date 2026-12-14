import java.util.Arrays;

class Solution {
    public int[][] reconstructQueue(int[][] people) {
        Arrays.sort(people, (a, b) -> a[0] != b[0]
                ? Integer.compare(a[0], b[0]) : Integer.compare(b[1], a[1]));
        int n = people.length;
        int[] free = new int[n + 1];
        for (int i = 1; i <= n; i++) free[i] = i & -i;
        int[][] answer = new int[n][];

        for (int[] person : people) {
            int rank = person[1] + 1;
            int before = 0;
            for (int step = Integer.highestOneBit(n); step > 0; step >>= 1) {
                int candidate = before + step;
                if (candidate <= n && free[candidate] < rank) {
                    rank -= free[candidate];
                    before = candidate;
                }
            }

            answer[before] = person;
            for (int i = before + 1; i <= n; i += i & -i) {
                free[i]--;
            }
        }
        return answer;
    }
}
