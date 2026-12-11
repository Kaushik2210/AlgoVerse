export interface ProofStep {
  text: string;
  /** LaTeX source, rendered as a display equation under the text */
  math?: string;
}

export interface Proof {
  id: string;
  title: string;
  claim: string;
  steps: ProofStep[];
  conclusion: string;
}

export const PROOFS: Proof[] = [
  {
    id: "binary-search",
    title: "Binary search is logarithmic",
    claim: String.raw`T(n) = O(\log n)`,
    steps: [
      { text: "Each comparison costs constant time and leaves at most half of the range.", math: String.raw`T(n) \le T\!\left(\tfrac{n}{2}\right) + c` },
      { text: "Unroll the recurrence k times.", math: String.raw`T(n) \le T\!\left(\tfrac{n}{2^{k}}\right) + kc` },
      { text: "The range reaches one element when the divisor equals n.", math: String.raw`\frac{n}{2^{k}} = 1 \iff k = \log_2 n` },
    ],
    conclusion: String.raw`T(n) \le T(1) + c \log_2 n = O(\log n)`,
  },
  {
    id: "merge-sort",
    title: "Merge sort is n log n",
    claim: String.raw`T(n) = \Theta(n \log n)`,
    steps: [
      { text: "Sort two halves, then merge them in linear time.", math: String.raw`T(n) = 2\,T\!\left(\tfrac{n}{2}\right) + cn` },
      { text: "At depth i of the recursion tree there are 2 to the i subproblems, each of size n over 2 to the i.", math: String.raw`2^{i} \cdot c\,\frac{n}{2^{i}} = cn` },
      { text: "So every level costs the same, and there is one level for each halving, plus the leaves.", math: String.raw`\text{levels} = \log_2 n + 1` },
    ],
    conclusion: String.raw`T(n) = cn(\log_2 n + 1) = \Theta(n \log n)`,
  },
  {
    id: "heapify",
    title: "Building a heap is linear",
    claim: String.raw`T(n) = O(n)`,
    steps: [
      { text: "A node at height h sifts down at most h levels, and there are not many tall nodes.", math: String.raw`\#\{\text{nodes at height } h\} \le \left\lceil \frac{n}{2^{h+1}} \right\rceil` },
      { text: "Add the work over every height.", math: String.raw`T(n) \le \sum_{h=0}^{\lfloor \log_2 n \rfloor} \left\lceil \frac{n}{2^{h+1}} \right\rceil O(h) = O\!\left(n \sum_{h=0}^{\infty} \frac{h}{2^{h}}\right)` },
      { text: "That infinite series converges to a constant.", math: String.raw`\sum_{h=0}^{\infty} \frac{h}{2^{h}} = 2` },
    ],
    conclusion: String.raw`T(n) = O(2n) = O(n)`,
  },
  {
    id: "dynamic-array",
    title: "Appending to a dynamic array is constant on average",
    claim: String.raw`\text{amortised cost per append} = O(1)`,
    steps: [
      { text: "When the array is full its capacity doubles, which copies every element.", math: String.raw`\text{copy sizes: } 1, 2, 4, \dots, 2^{k} \quad \text{with } 2^{k} < n` },
      { text: "The copies form a geometric series.", math: String.raw`\sum_{i=0}^{k} 2^{i} = 2^{k+1} - 1 < 2n` },
      { text: "Add the n ordinary writes.", math: String.raw`\text{total} < n + 2n = 3n` },
    ],
    conclusion: String.raw`\frac{3n}{n} = O(1) \text{ per append}`,
  },
  {
    id: "sorting-lower-bound",
    title: "Comparison sorting cannot beat n log n",
    claim: String.raw`\text{worst case} = \Omega(n \log n)`,
    steps: [
      { text: "A sort must be able to produce every ordering of n distinct items.", math: String.raw`n! \text{ possible orderings}` },
      { text: "Each comparison has two outcomes, so h comparisons can tell apart at most 2 to the h cases.", math: String.raw`2^{h} \ge n! \implies h \ge \log_2 (n!)` },
      { text: "At least half of the factors in n factorial are n over 2 or larger.", math: String.raw`\log_2 (n!) \ge \log_2 \left(\tfrac{n}{2}\right)^{n/2} = \tfrac{n}{2} \log_2 \tfrac{n}{2}` },
    ],
    conclusion: String.raw`h = \Omega(n \log n)`,
  },
  {
    id: "master-theorem",
    title: "The master theorem",
    claim: String.raw`T(n) = a\,T\!\left(\tfrac{n}{b}\right) + \Theta(n^{d}), \quad a \ge 1,\; b > 1,\; d \ge 0`,
    steps: [
      { text: "Compare the work done splitting and combining with the number of leaves. Level i of the recursion tree costs:", math: String.raw`a^{i} \left(\frac{n}{b^{i}}\right)^{d} = n^{d} \left(\frac{a}{b^{d}}\right)^{i}` },
      { text: "This is a geometric series, so the ratio a over b to the d decides which end dominates." },
      { text: "A ratio below one favours the root, exactly one makes every level equal, and above one favours the leaves." },
    ],
    conclusion: String.raw`T(n) = \begin{cases} \Theta(n^{d}) & d > \log_b a \\ \Theta(n^{d} \log n) & d = \log_b a \\ \Theta(n^{\log_b a}) & d < \log_b a \end{cases}`,
  },
];
