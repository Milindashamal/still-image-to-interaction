import { describe, it, expect } from "vitest";
import { scoreOf } from "../lib/quiz-store";
import { QUESTIONS } from "../lib/quiz-data";

describe("quiz scoring", () => {
  it("has 20 questions", () => expect(QUESTIONS).toHaveLength(20));
  it("scores only matching answers; unanswered count as wrong", () => {
    const key = QUESTIONS.map((q) => q.answer);
    expect(scoreOf(key, key)).toBe(20);
    const a = [...key] as (number | null)[];
    a[0] = null; a[1] = (key[1]! + 1) % 4;
    expect(scoreOf(a, key)).toBe(18);
  });
  it("Q1 answer is Photosynthesis", () => expect(QUESTIONS[0]!.options[QUESTIONS[0]!.answer]).toBe("Photosynthesis"));
});
