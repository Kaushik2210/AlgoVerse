import { useSoundStore } from "@/lib/store/sound";

let context: AudioContext | null = null;

function tone(frequency: number, delay: number, duration: number) {
  context ??= new AudioContext();
  // Browsers start the context suspended until a user gesture.
  void context.resume();
  const start = context.currentTime + delay;
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = "sine";
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(0.06, start);
  gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
  oscillator.connect(gain).connect(context.destination);
  oscillator.start(start);
  oscillator.stop(start + duration);
}

function enabled() {
  return typeof window !== "undefined" && "AudioContext" in window && useSoundStore.getState().enabled;
}

/** A short blip whose pitch rises as the walkthrough advances. */
export function playStep(progress: number) {
  if (enabled()) tone(330 + 330 * progress, 0, 0.08);
}

/** A rising three-note chime for finishing something. */
export function playSuccess() {
  if (!enabled()) return;
  [523, 659, 784].forEach((frequency, i) => tone(frequency, i * 0.09, 0.18));
}

/** A low note for a wrong answer. */
export function playError() {
  if (enabled()) tone(180, 0, 0.22);
}
