import { describe, expect, it } from "vitest";
import { stackOffset } from "@/data/projects";

describe("stackOffset", () => {
  it("puts the active card at the front and the next one behind it", () => {
    expect(stackOffset(0, 0, 3)).toBe(0);
    expect(stackOffset(1, 0, 3)).toBe(1);
    expect(stackOffset(2, 0, 3)).toBe(2);
  });

  it("sends the previous card to the back of the stack after moving on", () => {
    expect(stackOffset(1, 1, 2)).toBe(0);
    expect(stackOffset(0, 1, 2)).toBe(1);
  });

  it("keeps cycling in both directions", () => {
    expect(stackOffset(0, 4, 2)).toBe(0);
    expect(stackOffset(1, -1, 2)).toBe(0);
  });
});
