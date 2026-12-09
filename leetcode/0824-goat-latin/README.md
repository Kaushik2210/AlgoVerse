# 824. Goat Latin

**Commonly asked at:** Amazon

You're given a sentence `sentence` made of words separated by single spaces. Convert it to "Goat Latin" using these rules: if a word starts with a vowel (a, e, i, o, u, either case), just append "ma" to it. Otherwise, move the first letter to the end, then append "ma". Finally, append one extra letter 'a' to the word, where the number of 'a's equals the word's 1-indexed position in the sentence. Return the resulting sentence.

**Example 1:**
```
Input: sentence = "I speak Goat Latin"
Output: "Imaa peaksmaaa oatGmaaaa atinLmaaaaa"
```

**Example 2:**
```
Input: sentence = "The quick brown fox jumped over the lazy dog"
Output: "heTmaa uickqmaaa rownbmaaaa oxfmaaaaa umpedjmaaaaaa overmaaaaaaa hetmaaaaaaaa azylmaaaaaaaaa ogdmaaaaaaaaaa"
```

**Constraints:**
- 1 <= sentence.length <= 150
- sentence consists of English letters and spaces
- sentence has no leading or trailing spaces
- All words in sentence are separated by a single space

## Approach

This is a direct rule-following transformation with no tricky part beyond careful string building. Split the sentence into words and process each one with its 1-indexed position `i`:

1. If the first character is a vowel (checked against a small set covering both cases), just tack "ma" onto the end.
2. Otherwise, slice off the first character, append it to the rest of the word, then append "ma" — equivalent to a one-character left rotation followed by "ma".
3. Append `i` copies of the letter 'a' (using the word's 1-based position in the sentence).

Join the transformed words back together with single spaces.

**Time complexity:** O(n + w^2), where n is the sentence length and w is the number of words. The extra `a` characters alone number `w * (w + 1) / 2`.

**Space complexity:** O(n + w^2) for the output and, in the checked-in implementations, the strings used to assemble it.

## Walkthrough

Use `sentence = "Egg pan Up"`.

1. `"Egg"` starts with the vowel `E`. Keep the word intact, append `"ma"`, then add one `a` to get `"Eggmaa"`.
2. `"pan"` starts with the consonant `p`. Move it to the end to form `"anp"`, append `"ma"`, then add two `a` characters to get `"anpmaaa"`.
3. `"Up"` starts with the vowel `U`. Append `"ma"` and three more `a` characters to get `"Upmaaaa"`.

The output is `"Eggmaa anpmaaa Upmaaaa"`.

## Common mistakes

- Check uppercase vowels and preserve the original capitalization when rotating a word.
- Count the extra `a` characters by one-based word position. The `a` already in `"ma"` is part of the base suffix.

## Follow-ups

- *Per word:* if it starts with a vowel add `ma`, otherwise move the first letter to the end first, then add `a` repeated `index + 1` times.
- *Vowels* include uppercase letters.
