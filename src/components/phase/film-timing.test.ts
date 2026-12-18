import { describe, expect, it } from "vitest";
import { advanceFilm, filmArc, FILM_END, handMotion } from "./film-timing";

describe("cohesive manipulation film", () => {
  it("finishes the reach before closing, and closes before lifting", () => {
    expect(handMotion(filmArc(14.9))).toMatchObject({ reach: 1, close: 0, lift: 0 });
    expect(handMotion(filmArc(15.8))).toMatchObject({ close: 1, lift: 0, attach: 1 });
    expect(handMotion(filmArc(19.2)).lift).toBe(1);
  });
  it("attaches continuously during the closed-hand hold, without a lift-time snap", () => {
    const a = handMotion(0.83999);
    const b = handMotion(0.84001);
    expect(Math.abs(a.attach - b.attach)).toBeLessThan(0.00001);
    expect(a.close).toBe(1);
    expect(b.close).toBe(1);
  });
  it("keeps the arc continuous and monotonic through every beat", () => {
    let last = filmArc(0);
    for (let s = 0.01; s <= FILM_END; s += 0.01) {
      const next = filmArc(s);
      expect(next).toBeGreaterThanOrEqual(last);
      expect(next - last).toBeLessThan(0.005);
      last = next;
    }
    expect(filmArc(20.2)).toBe(1);
    expect(filmArc(FILM_END + 10)).toBe(1);
  });
  it("uses real elapsed time while preserving pause and a bounded closing hold", () => {
    expect(advanceFilm(12, 0.3, true)).toBe(12.3);
    expect(advanceFilm(12, 2, false)).toBe(12);
    expect(advanceFilm(22.9, 0.3, true)).toBe(FILM_END);
  });
});
