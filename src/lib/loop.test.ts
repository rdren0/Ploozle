import { describe, expect, it } from "vitest";
import type { QueueItem } from "../types";
import { indexAfterEnd, pruneLoops, toggleLoop } from "./loop";

function track(id: string): QueueItem {
  return { id, url: `https://youtu.be/${id}`, title: id, link: { source: "youtube", kind: "video", mediaId: id } };
}

const queue = [track("a"), track("b"), track("c")];

describe("indexAfterEnd", () => {
  it("moves on to the next track", () => {
    expect(indexAfterEnd(queue, 0, [])).toBe(1);
  });

  it("wraps round at the end of the queue", () => {
    expect(indexAfterEnd(queue, 2, [])).toBe(0);
  });

  it("stays on a looping track", () => {
    expect(indexAfterEnd(queue, 1, ["b"])).toBe(1);
  });

  it("ignores loops on other tracks", () => {
    expect(indexAfterEnd(queue, 0, ["b"])).toBe(1);
  });

  it("has nowhere to go in an empty queue", () => {
    expect(indexAfterEnd([], 0, ["a"])).toBe(-1);
  });
});

describe("toggleLoop", () => {
  it("turns a loop on", () => {
    expect(toggleLoop(["a"], "b")).toEqual(["a", "b"]);
  });

  it("turns a loop off", () => {
    expect(toggleLoop(["a", "b"], "a")).toEqual(["b"]);
  });
});

describe("pruneLoops", () => {
  it("forgets tracks that left the queue", () => {
    expect(pruneLoops(["a", "gone"], queue)).toEqual(["a"]);
  });
});
