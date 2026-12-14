# 204. Count Primes

**Commonly asked at:** Amazon

Given an integer `n`, return the number of prime numbers that are strictly less than `n`.

**Example 1:**
```
Input: n = 10
Output: 4
Explanation: 2, 3, 5, 7 are the primes less than 10.
```

**Example 2:**
```
Input: n = 0
Output: 0
```

**Constraints:**
- 0 <= n <= 5 * 10^6

## Approach

Checking each number below `n` for primality on its own (trial division up to its square root) works but is wasteful — it re-derives the same divisibility facts over and over for different numbers.

The Sieve of Eratosthenes flips the direction of the work: instead of asking "is this number prime?" one at a time, start by assuming everything is prime, then walk each prime you find and cross off every multiple of it as composite. Starting each sweep at `i * i` (rather than `2 * i`) is a small but real optimization — any smaller multiple of `i` was already crossed off by a smaller prime factor. Once `i * i >= n` there's nothing left to sieve, since any composite below `n` must have a factor at or below its square root.

The optimized sieve stores only odd candidates. Index `i` represents `2*i + 1`, so index zero represents 1 and starts cleared. Count the prime 2 separately. For an odd prime `p`, start at the index of `p*p` and advance by `p` array slots, skipping the even multiples. Python marks the stepped slice at once. Java and C++ mark it with a loop.

**Time complexity:** O(n log log n) for the sieve.
**Space complexity:** O(n) bytes for the odd-candidate flags and temporary marking slice.

## Walkthrough

For `n = 13`, the flag positions represent `[1,3,5,7,9,11]`. Clear 1 immediately. The first odd prime, 3, marks its square 9. The next odd candidate, 5, has a square beyond the bound. The remaining odd primes are `[3,5,7,11]`. Include 2 to get five primes strictly below 13.

## Common mistakes

- Stop marking before the input bound. The task counts primes less than `n`, so 13 itself is excluded here.
- Start at the prime's square. Smaller multiples already have a smaller prime factor and were handled in earlier passes.

## Follow-ups

- *Sieve of Eratosthenes:* cross off multiples of each prime starting at its square.
- *Stop at the square root* of `n` for the outer loop.
