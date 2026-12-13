import java.util.HashMap;
import java.util.Map;

class Excel {
    private final int[][] mat;
    // Each formula stores the multiplicity of each referenced cell.
    private final Map<Integer, Map<Integer, Integer>> formulas = new HashMap<>();

    public Excel(int height, char width) {
        int w = width - 'A' + 1;
        mat = new int[height + 1][w];
    }

    private int key(int row, int col) {
        return row * 32 + col; // width is at most 26 ('A'..'Z'), so this is collision-free
    }

    public void set(int row, char column, int val) {
        int col = column - 'A';
        formulas.remove(key(row, col));
        mat[row][col] = val;
    }

    public int get(int row, char column) {
        int col = column - 'A';
        return getValue(key(row, col), new HashMap<>());
    }

    private int getValue(int cell, Map<Integer, Integer> memo) {
        Integer saved = memo.get(cell);
        if (saved != null) return saved;
        Map<Integer, Integer> references = formulas.get(cell);
        int total = 0;
        if (references == null) {
            total = mat[cell / 32][cell % 32];
        } else {
            for (var ref : references.entrySet()) {
                total += ref.getValue() * getValue(ref.getKey(), memo);
            }
        }
        memo.put(cell, total);
        return total;
    }

    public int sum(int row, char column, String[] numbers) {
        int col = column - 'A';
        Map<Integer, Integer> cells = new HashMap<>();
        for (String token : numbers) {
            if (token.contains(":")) {
                String[] parts = token.split(":");
                int[] topLeft = parseCell(parts[0]);
                int[] bottomRight = parseCell(parts[1]);
                for (int r = topLeft[0]; r <= bottomRight[0]; r++) {
                    for (int c = topLeft[1]; c <= bottomRight[1]; c++) {
                        cells.merge(key(r, c), 1, Integer::sum);
                    }
                }
            } else {
                int[] parsed = parseCell(token);
                cells.merge(key(parsed[0], parsed[1]), 1, Integer::sum);
            }
        }
        formulas.put(key(row, col), cells);
        return getValue(key(row, col), new HashMap<>());
    }

    private int[] parseCell(String s) {
        int c = s.charAt(0) - 'A';
        int r = Integer.parseInt(s.substring(1));
        return new int[]{r, c};
    }
}

/**
 * Your Excel object will be instantiated and called as such:
 * Excel obj = new Excel(height, width);
 * obj.set(row,column,val);
 * int param_2 = obj.get(row,column);
 * int param_3 = obj.sum(row,column,numbers);
 */
