"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

interface SoundState {
  /** Off until the user asks for it. */
  enabled: boolean;
  toggle: () => void;
}

export const useSoundStore = create<SoundState>()(
  persist(
    (set) => ({
      enabled: false,
      toggle: () => set((s) => ({ enabled: !s.enabled })),
    }),
    { name: "algoverse-sound" }
  )
);
