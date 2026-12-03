"use client";

import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { maxComparison } from "@/lib/site";

type StayState = {
  compared: string[];
  saved: string[];
  viewed: string[];
  toggleCompare: (id: string) => void;
  toggleSaved: (id: string) => void;
  trackViewed: (id: string) => void;
  clearCompare: () => void;
  clearViewed: () => void;
};

export const useStays = create<StayState>()(persist((set) => ({
  compared: [], saved: [], viewed: [],
  toggleCompare: (id) => set(({ compared }) => ({
    compared: compared.includes(id) ? compared.filter((entry) => entry !== id)
      : compared.length < maxComparison ? [...compared, id] : compared,
  })),
  toggleSaved: (id) => set(({ saved }) => ({
    saved: saved.includes(id) ? saved.filter((entry) => entry !== id) : [id, ...saved].slice(0, 60),
  })),
  trackViewed: (id) => set(({ viewed }) => ({ viewed: [id, ...viewed.filter((entry) => entry !== id)].slice(0, 16) })),
  clearCompare: () => set({ compared: [] }),
  clearViewed: () => set({ viewed: [] }),
}), {
  name: "myroom-stays-v1", storage: createJSONStorage(() => localStorage), skipHydration: true,
  partialize: ({ compared, saved, viewed }) => ({ compared, saved, viewed }),
}));

export function comparePath(ids: string[]) {
  return ids.length ? "/compare?homes=" + ids.join(",") : "/compare";
}
