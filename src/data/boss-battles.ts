export interface BossQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface Boss {
  id: string;
  name: string;
  theme: string;
  xp: number;
  seconds: number;
  /** At least 8: six hits to win plus two misses to spare. */
  questions: BossQuestion[];
}

const q = (question: string, options: string[], correctIndex: number, explanation: string): BossQuestion => ({
  question,
  options,
  correctIndex,
  explanation,
});

export const BOSSES: Boss[] = [
  {
    id: "complexity-warden",
    name: "The Complexity Warden",
    theme: "Time and space complexity",
    xp: 150,
    seconds: 30,
    questions: [
      q("Binary search on a sorted array of n items takes:", ["O(1)", "O(log n)", "O(n)", "O(n log n)"], 1, "Each comparison halves the remaining range."),
      q("Building a binary heap from n items with bottom-up heapify takes:", ["O(log n)", "O(n)", "O(n log n)", "O(n^2)"], 1, "Most nodes sit near the bottom and sift only a short way."),
      q("The worst case of quicksort is:", ["O(n)", "O(n log n)", "O(n^2)", "O(2^n)"], 2, "A pivot that is always the smallest or largest removes only one item per pass."),
      q("Merge sort needs how much extra space for an array?", ["O(1)", "O(log n)", "O(n)", "O(n^2)"], 2, "Merging uses a temporary buffer as large as the data."),
      q("Two nested loops where the inner runs j from i to n do how much work?", ["O(n)", "O(n log n)", "O(n^2)", "O(n^3)"], 2, "n + (n-1) + ... + 1 is about n squared over two."),
      q("Appending to a dynamic array costs, amortised:", ["O(1)", "O(log n)", "O(n)", "O(n log n)"], 0, "Resizes are rare enough that their cost averages out."),
      q("A loop that doubles i until it reaches n runs:", ["n times", "n/2 times", "about log n times", "n squared times"], 2, "Doubling reaches n after log base 2 of n steps."),
      q("Listing every subset of n items produces:", ["n subsets", "n^2 subsets", "2^n subsets", "n! subsets"], 2, "Each item is either in or out."),
      q("Looking up a key in a hash table is, in the worst case:", ["O(1)", "O(log n)", "O(n)", "O(n^2)"], 2, "If every key collides, the lookup scans them all."),
    ],
  },
  {
    id: "structure-hydra",
    name: "The Structure Hydra",
    theme: "Choosing the right data structure",
    xp: 200,
    seconds: 30,
    questions: [
      q("You need the smallest item repeatedly while new items keep arriving.", ["Stack", "Min-heap", "Linked list", "Hash set"], 1, "A heap gives the minimum at once and inserts in O(log n)."),
      q("You need to undo actions in reverse order.", ["Queue", "Stack", "Heap", "Trie"], 1, "Last in, first out."),
      q("You need all words that start with a given prefix.", ["Hash map", "Trie", "Queue", "Union-Find"], 1, "Walk the prefix, then explore everything below it."),
      q("You need to know quickly whether two nodes are connected as edges are added.", ["Union-Find", "Stack", "Heap", "Segment tree"], 0, "It merges groups and finds them in near constant time."),
      q("You need range sums on an array that keeps changing.", ["Prefix sum array", "Fenwick tree", "Hash set", "Queue"], 1, "Both update and query cost O(log n)."),
      q("You need O(1) get and put with least-recently-used eviction.", ["Array", "Hash map plus doubly linked list", "Binary heap", "Sorted array"], 1, "The map finds the node and the list tracks the order."),
      q("You need to explore a maze for the fewest steps to the exit.", ["Stack", "Queue", "Heap of strings", "Trie"], 1, "Breadth-first search expands in order of distance."),
      q("You need to test membership in a huge set with little memory and can accept rare false positives.", ["Bloom filter", "Linked list", "AVL tree", "Skip list"], 0, "A Bloom filter never misses a member but may occasionally claim a non-member."),
      q("You need keys kept in sorted order with O(log n) insert and search.", ["Hash map", "Balanced binary search tree", "Unsorted array", "Stack"], 1, "A balanced tree keeps order and bounded height."),
    ],
  },
  {
    id: "pattern-phantom",
    name: "The Pattern Phantom",
    theme: "Recognising interview patterns",
    xp: 250,
    seconds: 45,
    questions: [
      q("Longest substring without repeating characters.", ["Sliding window", "Binary search", "Topological sort", "Union-Find"], 0, "Grow the window on the right and shrink it when a repeat appears."),
      q("Find two numbers in a sorted array that add up to a target.", ["Two pointers", "Backtracking", "Trie", "Monotonic stack"], 0, "Move whichever end brings the sum closer."),
      q("For each day, how long until a warmer temperature?", ["Monotonic stack", "Two heaps", "Prefix sum", "Bit manipulation"], 0, "Keep days waiting for a warmer one on a stack."),
      q("The median of a stream of numbers.", ["Two heaps", "Cyclic sort", "Greedy", "Sliding window"], 0, "One heap holds the lower half and one the upper half."),
      q("Can all courses be finished given their prerequisites?", ["Topological ordering", "Two pointers", "Knapsack", "Prefix search"], 0, "It fails exactly when the prerequisites form a cycle."),
      q("The smallest ship capacity that delivers all packages within D days.", ["Binary search on the answer", "Dynamic programming on two strings", "Fast and slow pointers", "Merge intervals"], 0, "Feasibility only improves as capacity grows."),
      q("Detect whether a linked list loops back on itself.", ["Fast and slow pointers", "Heap", "Backtracking", "Segment tree"], 0, "The fast pointer catches the slow one inside a cycle."),
      q("Split numbers into two groups with equal sums.", ["Knapsack", "Sliding window", "Tree BFS", "K-way merge"], 0, "Ask whether some subset reaches half the total."),
      q("Count the subarrays whose sum equals k, with negative numbers allowed.", ["Prefix sums with a hash map", "Sliding window", "Greedy", "Binary search"], 0, "Negative numbers break the window, but earlier prefix sums can still be counted."),
    ],
  },
];
