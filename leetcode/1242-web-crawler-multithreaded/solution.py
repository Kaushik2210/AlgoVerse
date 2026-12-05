from collections import deque
from concurrent.futures import FIRST_COMPLETED, ThreadPoolExecutor, wait
from typing import List
from urllib.parse import urlsplit


class HtmlParser:
    def getUrls(self, url: str) -> List[str]:
        pass


class Solution:
    def crawl(self, startUrl: str, htmlParser: 'HtmlParser') -> List[str]:
        hostname = self._hostname(startUrl)
        visited = {startUrl}
        queue = deque([startUrl])

        max_workers = 8
        with ThreadPoolExecutor(max_workers=max_workers) as executor:
            pending = set()
            while queue or pending:
                while queue and len(pending) < max_workers:
                    pending.add(executor.submit(htmlParser.getUrls, queue.popleft()))

                completed, pending = wait(pending, return_when=FIRST_COMPLETED)
                for future in completed:
                    for next_url in future.result():
                        if next_url not in visited and self._hostname(next_url) == hostname:
                            visited.add(next_url)
                            queue.append(next_url)

        return list(visited)

    def _hostname(self, url: str) -> str | None:
        return urlsplit(url).hostname
