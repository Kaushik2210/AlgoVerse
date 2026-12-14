#include <deque>
#include <functional>
#include <queue>
#include <unordered_map>
#include <unordered_set>
#include <utility>
#include <vector>

class Twitter {
    static constexpr int feedLimit = 10;

    struct Tweet {
        int time;
        int id;
    };

    using Log = std::deque<Tweet>;
    struct Cursor {
        const Log* log;
        int index;
        bool operator<(const Cursor& other) const {
            return (*log)[index].time < (*other.log)[other.index].time;
        }
    };

    int timer = 0;
    std::unordered_map<int, Log> tweets;
    std::unordered_map<int, std::unordered_set<int>> following;

    void addNewest(int author, std::vector<Cursor>& firstTweets) const {
        auto found = tweets.find(author);
        if (found == tweets.end() || found->second.empty()) return;
        firstTweets.push_back({&found->second, static_cast<int>(found->second.size()) - 1});
    }

public:
    void postTweet(int userId, int tweetId) {
        auto& log = tweets[userId];
        log.push_back({timer++, tweetId});
        if (log.size() > feedLimit) log.pop_front();
    }

    std::vector<int> getNewsFeed(int userId) const {
        std::vector<Cursor> firstTweets;
        addNewest(userId, firstTweets);
        auto authors = following.find(userId);
        if (authors != following.end()) {
            for (int author : authors->second) addNewest(author, firstTweets);
        }

        std::priority_queue<Cursor> ready(std::less<Cursor>{}, std::move(firstTweets));
        std::vector<int> result;
        result.reserve(feedLimit);
        while (!ready.empty() && result.size() < feedLimit) {
            auto current = ready.top();
            ready.pop();
            result.push_back((*current.log)[current.index].id);
            if (--current.index >= 0) ready.push(current);
        }
        return result;
    }

    void follow(int followerId, int followeeId) {
        if (followerId != followeeId) following[followerId].insert(followeeId);
    }

    void unfollow(int followerId, int followeeId) {
        auto authors = following.find(followerId);
        if (authors != following.end()) {
            authors->second.erase(followeeId);
            if (authors->second.empty()) following.erase(authors);
        }
    }
};
