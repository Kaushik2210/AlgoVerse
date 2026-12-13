import type { StepSequence } from "./types";
import type { IntervalVizState } from "./patterns";

/** [start, end) times of meetings. */
export const MEETINGS: [number, number][] = [
  [0, 30],
  [5, 10],
  [15, 20],
  [10, 25],
  [20, 35],
];

interface Event {
  time: number;
  /** +1 when a meeting starts, -1 when one ends */
  delta: 1 | -1;
  id: string;
}

export function sweepLineSteps(meetings: [number, number][]): StepSequence<IntervalVizState> {
  const intervals = meetings.map(([start, end], i) => ({ id: `m${i}`, start, end }));
  const min = Math.min(...meetings.map((m) => m[0]));
  const max = Math.max(...meetings.map((m) => m[1]));
  const events: Event[] = intervals.flatMap((iv) => [
    { time: iv.start, delta: 1 as const, id: iv.id },
    { time: iv.end, delta: -1 as const, id: iv.id },
  ]);
  // On a tie the ending meeting frees its room before the next one starts.
  events.sort((a, b) => a.time - b.time || a.delta - b.delta);

  const steps: StepSequence<IntervalVizState> = [];
  const active = new Set<string>();
  const finished: string[] = [];
  let best = 0;

  const snapshot = (): IntervalVizState => ({
    intervals,
    comparing: [...active],
    merged: [...finished],
    min,
    max,
  });

  steps.push({
    state: snapshot(),
    narration: `Turn ${meetings.length} meetings into ${events.length} events: a +1 when one starts and a -1 when one ends. Sort them by time, with endings first on a tie.`,
    highlightedLine: 2,
    stats: { rooms: 0, most: 0 },
  });

  for (const event of events) {
    if (event.delta === 1) active.add(event.id);
    else {
      active.delete(event.id);
      finished.push(event.id);
    }
    best = Math.max(best, active.size);
    steps.push({
      state: snapshot(),
      narration:
        event.delta === 1
          ? `Time ${event.time}: a meeting starts, so ${active.size} room(s) are in use.`
          : `Time ${event.time}: a meeting ends, so ${active.size} room(s) are in use.`,
      highlightedLine: event.delta === 1 ? 8 : 9,
      stats: { time: event.time, rooms: active.size, most: best },
    });
  }

  steps.push({
    state: snapshot(),
    narration: `The most meetings ever running at once is ${best}, so ${best} rooms are enough.`,
    highlightedLine: 12,
    stats: { rooms: 0, most: best },
  });
  return steps;
}

export const SWEEP_CODE = `function minMeetingRooms(meetings) {
  const events = [];
  for (const [start, end] of meetings) {
    events.push([start, 1], [end, -1]);
  }
  // an ending (-1) sorts before a start (+1) at the same time
  events.sort((a, b) => a[0] - b[0] || a[1] - b[1]);

  let rooms = 0, most = 0;
  for (const [, delta] of events) {
    rooms += delta;
    most = Math.max(most, rooms);
  }
  return most;
}`;
