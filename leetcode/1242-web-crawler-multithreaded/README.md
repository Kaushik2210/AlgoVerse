# 1242. Web Crawler Multithreaded

**Commonly asked at:** Google, Meta, Amazon

> **Local verification:** A mock `HtmlParser` checks overlapping calls, duplicate links, exact hostname matching, and the examples.

Given a `startUrl` and an `HtmlParser` interface, crawl every URL reachable from `startUrl` that shares the same hostname, and return them all (in any order). Your crawler should:

- Start from `startUrl`.
- Call `HtmlParser.getUrls(url)` to get every URL linked from a given page.
- Never crawl the same URL twice.
- Only follow links that are under the same hostname as `startUrl` (e.g. from `"http://news.yahoo.com/news"`, only URLs whose hostname is exactly `"news.yahoo.com"` should be explored or included).

**Example:**
```
urls = [
  "http://news.yahoo.com",
  "http://news.yahoo.com/news",
  "http://news.yahoo.com/news/topics/",
  "http://news.google.com",
  "http://news.yahoo.com/us"
]
edges = [[2,0],[2,1],[3,2],[3,1],[0,4]]   // directed edges as (from-index, to-index) pairs
startUrl = "http://news.yahoo.com/news/topics/"   // urls[2]

Output: [
  "http://news.yahoo.com",
  "http://news.yahoo.com/news",
  "http://news.yahoo.com/news/topics/",
  "http://news.yahoo.com/us"
]

Explanation:
Starting from urls[2], the edges 2->0 and 2->1 lead to urls[0] and urls[1] (same hostname, followed).
From urls[0], edge 0->4 leads to urls[4] (same hostname, followed).
urls[3] ("news.google.com") is only reachable via 3->2 or 3->1, which are the wrong direction --
it's never linked TO from anything in the crawl, so it's correctly excluded either way, since
it also has a different hostname than the rest.
```

## Approach

Python and Java crawl the reachable graph with a thread pool and one coordinator:

1. Extract the hostname from `startUrl` and put the URL in the queue and the visited set.
2. Submit queued URLs to the pool while fewer than eight fetches are outstanding. Each worker calls the judge's `HtmlParser.getUrls` for one URL.
3. Wait for at least one fetch to finish. For each returned link, compare the full parsed hostname and check the visited set. The coordinator marks each eligible URL visited before enqueuing it, so several pages can discover the same URL without scheduling duplicate fetches.
4. Continue until the queue and the set of outstanding fetches are both empty. Return the visited URLs in any order.

**Time complexity:** O(V + E) traversal work, counting each URL and examined link as a unit. V is the number of same-host URLs reached, and E is the number of links returned by their parser calls. Fetch latency can overlap across up to eight workers.

**Space complexity:** O(V) for the visited set and queue, plus O(W) for futures and O(B) for buffered parser results. W is the worker limit (eight), and B counts links in results held while the coordinator processes them.

**C++ variant:** The C++ coordinator submits work in batches of at most eight parser calls. Each batch finishes before the next starts. All variants check the full hostname and mark a URL visited before scheduling it.

## Walkthrough

Start at `http://notes.test/start`. The parser returns `http://notes.test/a`, `http://notes.test/b`, and `http://notes.test.example/b` from that page. Add the first two links and discard the third because its hostname differs. Page `/a` links back to `/start` and across to `/b`, both already discovered. Page `/b` has no outgoing links. One valid output order is `["http://notes.test/start", "http://notes.test/a", "http://notes.test/b"]`.

## Common mistakes

- Compare full hostnames. A URL prefix check can accept `notes.test.example` as if it belonged to `notes.test`.
- Mark each URL visited when it enters the queue. Several fetched pages may link to the same URL.
- Process the links from all outstanding fetches before declaring the crawl complete. An empty queue can be temporary.

## Follow-ups

- *Core is breadth-first search:* a visited set and a hostname check, same as the single-threaded crawler.
- *With threads:* the visited set needs a lock or a concurrent set, and you must not mark a URL visited after fetching it or two workers can fetch it twice.
