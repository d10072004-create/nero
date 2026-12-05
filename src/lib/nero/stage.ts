import type { NeroState } from "@/lib/nero/types";

export type NeroMood = "talk" | "laugh";

const KEY = "nero-stage";

export function moodOf(text: string): NeroMood {
  return /ха-?ха|аха|хе-?хе|сміш|жарт|лол|\bhaha\b|ahaha|\blol\b|笑|хаха|хех/i.test(text) ? "laugh" : "talk";
}

export function publishStage(state: NeroState, mood: NeroMood) {
  if (typeof localStorage === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify({ state, mood, at: Date.now() }));
}

export function readStage(): { state: NeroState; mood: NeroMood } {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || "") as { state?: NeroState; mood?: NeroMood };
    const state = raw.state === "speaking" || raw.state === "listening" || raw.state === "thinking" ? raw.state : "idle";
    return { state, mood: raw.mood === "laugh" ? "laugh" : "talk" };
  } catch {
    return { state: "idle", mood: "talk" };
  }
}
