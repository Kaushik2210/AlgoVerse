import type { CodeSamples } from "./types";
import { SWEEP_CODE } from "@/lib/algorithms/sweepLine";

export const SWEEP_CODE_SAMPLES: CodeSamples = {
  js: SWEEP_CODE,
  python: `def min_meeting_rooms(meetings):
    events = []
    for start, end in meetings:
        events.append((start, 1))
        events.append((end, -1))
    events.sort()  # an ending (-1) sorts before a start (+1)

    rooms = most = 0
    for _, delta in events:
        rooms += delta
        most = max(most, rooms)
    return most`,
  java: `static int minMeetingRooms(int[][] meetings) {
    List<int[]> events = new ArrayList<>();
    for (int[] m : meetings) {
        events.add(new int[] {m[0], 1});
        events.add(new int[] {m[1], -1});
    }
    events.sort((a, b) -> a[0] != b[0] ? a[0] - b[0] : a[1] - b[1]);

    int rooms = 0, most = 0;
    for (int[] e : events) {
        rooms += e[1];
        most = Math.max(most, rooms);
    }
    return most;
}`,
  cpp: `int minMeetingRooms(const vector<vector<int>>& meetings) {
    vector<pair<int, int>> events;
    for (auto& m : meetings) {
        events.push_back({m[0], 1});
        events.push_back({m[1], -1});
    }
    sort(events.begin(), events.end());  // -1 sorts before +1

    int rooms = 0, most = 0;
    for (auto& [time, delta] : events) {
        rooms += delta;
        most = max(most, rooms);
    }
    return most;
}`,
};
