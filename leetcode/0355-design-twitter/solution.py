import heapq
from collections import defaultdict, deque
from itertools import chain
from typing import List


class Twitter:
    FEED_SIZE = 10

    def __init__(self):
        self.timer = 0
        self.tweets = defaultdict(lambda: deque(maxlen=self.FEED_SIZE))
        self.following = defaultdict(set)

    def postTweet(self, userId: int, tweetId: int) -> None:
        self.tweets[userId].append((self.timer, tweetId))
        self.timer += 1

    def getNewsFeed(self, userId: int) -> List[int]:
        heap = []
        authors = chain((userId,), self.following.get(userId, ()))
        for author in authors:
            posts = self.tweets.get(author)
            if posts:
                index = len(posts) - 1
                stamp, tweet = posts[index]
                heap.append((-stamp, tweet, author, index))
        heapq.heapify(heap)

        result = []
        while heap and len(result) < self.FEED_SIZE:
            _, tweet, author, index = heapq.heappop(heap)
            result.append(tweet)
            if index > 0:
                index -= 1
                stamp, previous = self.tweets[author][index]
                heapq.heappush(heap, (-stamp, previous, author, index))
        return result

    def follow(self, followerId: int, followeeId: int) -> None:
        if followerId != followeeId:
            self.following[followerId].add(followeeId)

    def unfollow(self, followerId: int, followeeId: int) -> None:
        following = self.following.get(followerId)
        if following is not None:
            following.discard(followeeId)


# Your Twitter object will be instantiated and called as such:
# obj = Twitter()
# obj.postTweet(userId,tweetId)
# param_2 = obj.getNewsFeed(userId)
# obj.follow(followerId,followeeId)
# obj.unfollow(followerId,followeeId)
