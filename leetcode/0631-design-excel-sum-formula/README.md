# 631. Design Excel Sum Formula

**Commonly asked at:** Amazon, Google, Microsoft, Airbnb

> **Local verification:** The walkthrough and a chained formula (A1 → B2 → C3) were checked through the public API. Changing A1 updates the next read of C3.

Design the basic functionality of Excel and implement a sum formula:

- `Excel(int height, char width)` — initializes an object with a sheet of size `height x width`. Rows are numbered `1` to `height`, columns are lettered `'A'` to `width`. Every cell starts at 0.
- `void set(int row, char column, int val)` — sets the raw value at `(row, column)` to `val`. This overwrites and cancels any formula that cell previously held.
- `int get(int row, char column)` — returns the current value at `(row, column)`.
- `int sum(int row, char column, List<String> numbers)` — sets `(row, column)` to a **formula**: the sum of every cell referenced in `numbers`, and returns that sum. This formula stays in effect — meaning the cell keeps recomputing live from its referenced cells — until the cell is overwritten by another `set` or `sum` call. Each entry in `numbers` is either:
  - `"ColRow"` — a single cell, e.g. `"F7"` is `mat[7]['F']`.
  - `"ColRow1:ColRow2"` — a rectangular range, e.g. `"B3:F7"` is every cell `mat[i][j]` for `3 <= i <= 7` and `'B' <= j <= 'F'`.

It's guaranteed there is never a circular formula reference.

**Example:**
```
Input:
["Excel", "set", "sum", "get", "set", "get"]
[[3, "C"], [1, "A", 2], [3, "C", ["A1", "A1:B2"]], [3, "C"], [2, "B", 2], [3, "C"]]

Output:
[null, null, 4, 4, null, 6]

Explanation:
Excel excel = new Excel(3, "C");
excel.set(1, "A", 2);                        // A1 = 2
excel.sum(3, "C", ["A1", "A1:B2"]);          // C3 = A1 + sum(A1:B2) = 2 + (2+0+0+0) = 4
excel.get(3, "C");                            // 4
excel.set(2, "B", 2);                         // B2 = 2, C3's formula still references it live
excel.get(3, "C");                            // C3 recomputes: A1(2) + sum(A1:B2 = 2+0+0+2) = 6
```

**Constraints:**
- 1 <= height <= 26
- 'A' <= width <= 'Z'
- 1 <= row <= height
- 'A' <= column <= width
- -100 <= val <= 100
- 1 <= numbers.length <= 5
- numbers[i] has the format "ColRow" or "ColRow1:ColRow2"
- It's guaranteed that there will not be any circular sum reference

## Approach

Python stores a count for each distinct cell referenced by a formula. A single-cell token contributes one occurrence, and a range contributes one occurrence for each cell in its rectangle. Overlapping ranges and repeated references increase the count for that cell.

A `get` call evaluates reachable formulas with a fresh memo. It reads each referenced cell's current value once per evaluation, multiplying by its occurrence count before adding it to the formula total. `set` removes a formula and writes a raw value. `sum` stores the new counted references and returns their value.

**Python time complexity:** O(1) for `set`, O(V + E) for `get`, and O(R + V + E) for `sum`. V counts reachable cells, E counts distinct dependency edges, and R is the number of reference occurrences expanded for the new formula.
**Python space complexity:** O(height * width + F) for the sheet and F stored distinct dependency edges. One evaluation uses O(V + D) for its memo and maximum dependency depth D.

## Walkthrough

```
set A1 = 2
sum C3 over [A1, A1:B2]   -> 4   (A1 counted twice)
set B2 = 2
get C3                    -> 6
```

## Common mistakes

- `set` must delete any formula on that cell.
- Repeated references count every time. Retain their counts when combining duplicate coordinates.

## Follow-ups

- *Reads are frequent:* cache values and push changes to dependent cells instead of recomputing on each `get`.
