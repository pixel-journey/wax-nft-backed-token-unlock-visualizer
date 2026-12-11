import { describe, expect, it } from "vitest";
import { SAMPLE_SCHEDULE, isBeforeCliff, unlocked } from "./unlock";

describe("isBeforeCliff", () => {
  it("is true one second before the cliff", () => {
    expect(unlocked(SAMPLE_SCHEDULE, 99)).toBe(0n);
    expect(isBeforeCliff(SAMPLE_SCHEDULE, 99)).toBe(true);
    expect(isBeforeCliff(SAMPLE_SCHEDULE, 100)).toBe(false);
  });
});
