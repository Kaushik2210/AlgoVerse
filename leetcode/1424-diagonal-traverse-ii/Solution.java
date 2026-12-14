import java.util.ArrayDeque;
import java.util.Deque;
import java.util.Iterator;
import java.util.List;

class Solution {
    public int[] findDiagonalOrder(List<List<Integer>> nums) {
        int total = 0;
        for (List<Integer> row : nums) total += row.size();

        int[] result = new int[total];
        int position = 0;
        Iterator<List<Integer>> rows = nums.iterator();
        Deque<Iterator<Integer>> pending = new ArrayDeque<>();
        while (rows.hasNext() || !pending.isEmpty()) {
            if (rows.hasNext()) {
                Iterator<Integer> nextRow = rows.next().iterator();
                if (nextRow.hasNext()) pending.addFirst(nextRow);
            }

            int diagonalSize = pending.size();
            for (int i = 0; i < diagonalSize; i++) {
                Iterator<Integer> row = pending.removeFirst();
                result[position++] = row.next();
                if (row.hasNext()) pending.addLast(row);
            }
        }
        return result;
    }
}
