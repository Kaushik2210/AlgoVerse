import java.net.URI;
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Deque;
import java.util.HashSet;
import java.util.List;
import java.util.Locale;
import java.util.Set;
import java.util.concurrent.CompletionService;
import java.util.concurrent.ExecutionException;
import java.util.concurrent.ExecutorCompletionService;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

class Solution {
    private static final int MAX_WORKERS = 8;

    public List<String> crawl(String startUrl, HtmlParser htmlParser) {
        String host = hostname(startUrl);
        Set<String> visited = new HashSet<>();
        Deque<String> queue = new ArrayDeque<>();
        visited.add(startUrl);
        queue.add(startUrl);

        ExecutorService pool = Executors.newFixedThreadPool(MAX_WORKERS);
        CompletionService<List<String>> completions = new ExecutorCompletionService<>(pool);
        try {
            int outstanding = 0;
            while (!queue.isEmpty() || outstanding > 0) {
                while (!queue.isEmpty() && outstanding < MAX_WORKERS) {
                    String url = queue.removeFirst();
                    completions.submit(() -> htmlParser.getUrls(url));
                    outstanding++;
                }

                List<String> links = completions.take().get();
                outstanding--;
                for (String link : links) {
                    if (host.equals(hostname(link)) && visited.add(link)) {
                        queue.addLast(link);
                    }
                }
            }
            return new ArrayList<>(visited);
        } catch (InterruptedException interrupted) {
            Thread.currentThread().interrupt();
            throw new IllegalStateException("Crawl interrupted", interrupted);
        } catch (ExecutionException failed) {
            throw new IllegalStateException("The parser failed", failed.getCause());
        } finally {
            pool.shutdownNow();
        }
    }

    private String hostname(String url) {
        return URI.create(url).getHost().toLowerCase(Locale.ROOT);
    }
}
