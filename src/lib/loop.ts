import type { QueueItem } from "../types";

/**
 * Where the queue goes when the current track finishes: back to the top of the
 * same track if it is set to loop, otherwise on to the next, wrapping round.
 *
 * Looping only holds the queue on that track while it plays by itself: picking
 * another track or skipping still moves on, because those don't go through here.
 */
export function indexAfterEnd(queue: QueueItem[], currentIndex: number, loopIds: string[]): number {
  if (queue.length === 0) return -1;
  const current = queue[currentIndex];
  if (current && loopIds.includes(current.id)) return currentIndex;
  return (currentIndex + 1) % queue.length;
}

/** Turns looping on or off for one track. */
export function toggleLoop(loopIds: string[], id: string): string[] {
  return loopIds.includes(id) ? loopIds.filter((l) => l !== id) : [...loopIds, id];
}

/** Drops loop marks for tracks no longer in the queue, so they don't pile up in room metadata. */
export function pruneLoops(loopIds: string[], queue: QueueItem[]): string[] {
  return loopIds.filter((id) => queue.some((item) => item.id === id));
}
