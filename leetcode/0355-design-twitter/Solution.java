import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Deque;
import java.util.HashMap;
import java.util.HashSet;
import java.util.Iterator;
import java.util.List;
import java.util.Map;
import java.util.PriorityQueue;
import java.util.Set;

class Twitter {
    private static final int FEED_LIMIT = 10;

    private record Tweet(int time, int id) {}

    private record Cursor(Tweet tweet, Iterator<Tweet> remaining) implements Comparable<Cursor> {
        public int compareTo(Cursor other) {
            return Integer.compare(other.tweet.time(), tweet.time());
        }
    }

    private int timer;
    private final Map<Integer, Deque<Tweet>> tweets = new HashMap<>();
    private final Map<Integer, Set<Integer>> following = new HashMap<>();

    public void postTweet(int userId, int tweetId) {
        Deque<Tweet> log = tweets.computeIfAbsent(userId, id -> new ArrayDeque<>());
        log.addLast(new Tweet(timer++, tweetId));
        if (log.size() > FEED_LIMIT) log.removeFirst();
    }

    public List<Integer> getNewsFeed(int userId) {
        List<Cursor> firstTweets = new ArrayList<>();
        addNewest(userId, firstTweets);
        for (int author : following.getOrDefault(userId, Set.of())) {
            addNewest(author, firstTweets);
        }

        PriorityQueue<Cursor> ready = new PriorityQueue<>(firstTweets);
        List<Integer> result = new ArrayList<>(FEED_LIMIT);
        while (!ready.isEmpty() && result.size() < FEED_LIMIT) {
            Cursor current = ready.remove();
            result.add(current.tweet().id());
            Iterator<Tweet> remaining = current.remaining();
            if (remaining.hasNext()) ready.add(new Cursor(remaining.next(), remaining));
        }
        return result;
    }

    private void addNewest(int author, List<Cursor> firstTweets) {
        Deque<Tweet> log = tweets.get(author);
        if (log == null || log.isEmpty()) return;
        Iterator<Tweet> remaining = log.descendingIterator();
        firstTweets.add(new Cursor(remaining.next(), remaining));
    }

    public void follow(int followerId, int followeeId) {
        if (followerId != followeeId) {
            following.computeIfAbsent(followerId, id -> new HashSet<>()).add(followeeId);
        }
    }

    public void unfollow(int followerId, int followeeId) {
        Set<Integer> authors = following.get(followerId);
        if (authors != null) {
            authors.remove(followeeId);
            if (authors.isEmpty()) following.remove(followerId);
        }
    }
}
