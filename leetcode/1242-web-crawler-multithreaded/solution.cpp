#include <algorithm>
#include <cctype>
#include <future>
#include <queue>
#include <string>
#include <unordered_set>
#include <vector>
using namespace std;

// The judge supplies the implementation.
class HtmlParser {
public:
    vector<string> getUrls(string url);
};

class Solution {
    static constexpr int maxWorkers = 8;

    string hostname(const string& url) {
        // The judge supplies HTTP URLs with a DNS hostname.
        size_t begin = url.find("://") + 3;
        size_t end = url.find_first_of("/:?#", begin);
        string host = url.substr(begin, end - begin);
        transform(host.begin(), host.end(), host.begin(), [](unsigned char ch) {
            return static_cast<char>(tolower(ch));
        });
        return host;
    }

public:
    vector<string> crawl(string startUrl, HtmlParser htmlParser) {
        string host = hostname(startUrl);
        unordered_set<string> visited{startUrl};
        queue<string> pending;
        pending.push(startUrl);

        while (!pending.empty()) {
            vector<future<vector<string>>> batch;
            while (!pending.empty() && batch.size() < maxWorkers) {
                string url = pending.front();
                pending.pop();
                batch.push_back(async(launch::async, [&htmlParser, url] {
                    return htmlParser.getUrls(url);
                }));
            }

            for (auto& result : batch) {
                for (const string& link : result.get()) {
                    if (hostname(link) == host && visited.insert(link).second) {
                        pending.push(link);
                    }
                }
            }
        }
        return {visited.begin(), visited.end()};
    }
};
