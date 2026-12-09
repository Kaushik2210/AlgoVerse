# 355. Design Twitter

**Commonly asked at:** Amazon, Bloomberg

Design a simplified version of Twitter where users can post tweets, follow/unfollow other users, and see the 10 most recent tweets in their news feed. Implement the `Twitter` class:

- `Twitter()` — initializes the object.
- `void postTweet(int userId, int tweetId)` — posts a new tweet with id `tweetId` by `userId`. Each call to this function will have a unique `tweetId`.
- `List<Integer> getNewsFeed(int userId)` — retrieves the 10 most recent tweet ids in the user's news feed, from users the user follows and the user themself. Each item must be posted by a different user (i.e., ordered from most recent to least recent).
- `void follow(int followerId, int followeeId)` — the user with id `followerId` starts following the user with id `followeeId`.
- `void unfollow(int followerId, int followeeId)` — the user with id `followerId` stops following the user with id `followeeId`.

**Example:**
```
Input:
["Twitter", "postTweet", "getNewsFeed", "follow", "postTweet", "getNewsFeed", "unfollow", "getNewsFeed"]
[[], [1, 5], [1], [1, 2], [2, 6], [1], [1, 2], [1]]

Output:
[null, null, [5], null, null, [6, 5], null, [5]]

Explanation:
Twitter twitter = new Twitter();
twitter.postTweet(1, 5);        // user 1 posts a new tweet (id = 5)
twitter.getNewsFeed(1);          // user 1's news feed should return [5]
twitter.follow(1, 2);            // user 1 follows user 2
twitter.postTweet(2, 6);        // user 2 posts a new tweet (id = 6)
twitter.getNewsFeed(1);          // user 1's news feed should return [6, 5]
twitter.unfollow(1, 2);          // user 1 unfollows user 2
twitter.getNewsFeed(1);          // user 1's news feed should return [5], since user 1 no longer follows user 2
```

**Constraints:**
- 1 <= userId, followerId, followeeId <= 500
- 0 <= tweetId <= 10^4
- All tweets have unique ids
- At most 3 * 10^4 calls total to postTweet, getNewsFeed, follow and unfollow

## Approach

Two things need tracking: who follows whom, and each user's own tweets in posting order. A `follows` map (`userId -> set of followeeIds`) handles the first. For tweets, each user keeps a list of `(timestamp, tweetId)` pairs, where `timestamp` is just a global counter that increments on every post — that gives a cheap, strictly increasing ordering key without needing real time.

The interesting part is `getNewsFeed`: gather the candidate tweet lists (the user's own, plus everyone they follow), and merge them to find the 10 most recent overall. Rather than concatenating every tweet from every followee and sorting the whole thing (wasteful when someone follows hundreds of people who've tweeted thousands of times), treat each user's tweet list as already sorted (newest last, since posts only append) and merge like in "merge k sorted lists" — a max-heap of "the most recent unconsumed tweet from each candidate user" pointer. Pop the globally most recent tweet, push that user's next-most-recent tweet back onto the heap, repeat until 10 tweets are collected or the heap is empty.

Python keeps only each author's ten newest posts. Any feed that could show an older post from that author also has at least ten newer posts from the same author, so the older post can never enter a ten-item feed. Collect the newest post from each visible author and heapify the collection in one pass. Reading an empty user does not create a log or follow record.

**Time complexity:** O(1) average for posting, following, and unfollowing. Feed retrieval takes O(F + 10 log(F + 1)), where F is the number of candidate authors including the reader.
**Space complexity:** O(E + 10U) for E follow links and U posting users, plus O(F) temporary space for the feed heap.

## Walkthrough

User 1 follows user 2. They post in this order: `(1,80), (2,20), (1,5), (2,2)`, where each pair is `(user, tweet ID)`. The heap starts with tweet 5 from user 1 and tweet 2 from user 2.

```text
newest popped    next tweet from that author
2                20
5                80
20               none
80               none
```

The feed for user 1 is `[2,5,20,80]`. After user 1 unfollows user 2, the feed becomes `[5,80]`.

## Common mistakes

- Order by posting time. Tweet IDs do not encode recency.
- Include the reader's own posts and stop after ten tweets. Advance only the author whose tweet was just popped.

## Follow-ups

- *News feed:* a k-way merge. Push each followed user's latest tweet into a heap and pop up to ten.
- *Timestamps:* use a global counter so tweets from different users compare by recency.
