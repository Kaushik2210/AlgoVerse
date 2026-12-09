# 1099. High Five

**Commonly asked at:** Amazon, Goldman Sachs

> **Note:** This is a LeetCode premium problem, so it can't be opened or submitted on a free account. Solved and verified independently against hand-built test cases.

You're given `items`, a list of `[student_id, score]` pairs. Each student is guaranteed to have at least 5 scores. For every student, compute the average of their top five scores (using integer division, i.e. rounded down), and return the results as `[student_id, average]` pairs sorted by `student_id` ascending.

**Example 1:**
```
Input: items = [[1,91],[1,92],[2,93],[2,97],[1,60],[2,77],[1,65],[1,87],[1,100],[2,100],[2,76]]
Output: [[1,87],[2,88]]
Explanation: Student 1's top five scores are 100,92,91,87,65 -> average 87.0 -> 87.
Student 2's top five (only five total) are 100,97,93,77,76 -> average 88.6 -> 88.
```

**Example 2:**
```
Input: items = [[1,100],[7,100],[1,100],[7,100],[1,100],[7,100],[1,100],[7,100],[1,100],[7,100]]
Output: [[1,100],[7,100]]
```

**Constraints:**
- 1 <= items.length <= 1000
- items[i].length == 2
- 1 <= id_i <= 1000
- 0 <= score_i <= 100
- Each student has at least 5 scores

## Approach

Rather than collecting every score per student and sorting the whole list just to grab the top 5, keep a min-heap of size at most 5 per student. Push until the heap holds five scores. In Python, compare later scores with the root and replace it only if the new score is higher. Equal scores already retained occupy separate slots. Replacing an equal root would leave the same five score values.

After processing every item, each student's heap holds exactly their top five scores. Sum each heap and divide by 5 (integer division, matching the required rounding). Since answers must be sorted by student id, iterate over the student ids in sorted order when building the result.

**Time complexity:** O(n log 5) = O(n) for processing all items (each heap push/pop is O(log 5), a constant), plus O(k log k) to sort the k distinct student ids for output order.

**Space complexity:** O(k) heaps of size at most 5 each, where k is the number of distinct students — O(k) overall.

## Walkthrough

Process `items = [[8, 72], [2, 50], [8, 99], [2, 80], [8, 40], [2, 80], [8, 86], [2, 91], [8, 90], [2, 93], [8, 83]]`. Student `8` has five scores before `83` arrives. Python compares `83` to the minimum, `40`, and replaces the root in one operation. Scores at or below a full heap's root leave the top five unchanged. The five retained scores total `430`, giving `430 // 5 = 86`. Student `2` keeps all five scores, including both `80` entries, for `394 // 5 = 78`. The output in student ID order is `[[2, 78], [8, 86]]`.

## Common mistakes

- Keep one heap per student and retain repeated scores as separate entries.
- Use integer division by five and emit rows in ascending student ID order.

## Follow-ups

- *Min-heap of size five per student,* or sort each list and average the top five.
- *Integer average:* the problem asks for integer division.
