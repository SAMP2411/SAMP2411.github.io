/** Shared film timing: a deliberate approach, closed-hand hold, lift, then resolution. */
export const FILM_END = 23;
export const ACTION_START = 12.2;
export const RESOLUTION_START = 19.2;
export const ease = (a: number, b: number, x: number) => {
  const k = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return k * k * k * (k * (k * 6 - 15) + 10);
};
const BEATS: [number, number][] = [
  [0, 0], [4.6, 0.03], [8.6, 0.3], [11.4, 0.54],
  [13.6, 0.66], [14.9, 0.76], [15.8, 0.84], [19.2, 0.97], [20.2, 1],
];
export function filmArc(seconds: number) {
  let prev = BEATS[0]!;
  for (const beat of BEATS.slice(1)) {
    if (seconds <= beat[0]) return prev[1] + (beat[1] - prev[1]) * ease(prev[0], beat[0], seconds);
    prev = beat;
  }
  return prev[1];
}
export function handMotion(t: number) {
  return {
    approach: ease(0.54, 0.66, t),
    reach: ease(0.66, 0.76, t),
    close: ease(0.76, 0.82, t),
    lift: ease(0.84, 0.97, t),
    attach: ease(0.82, 0.84, t),
  };
}
export function advanceFilm(seconds: number, delta: number, playing: boolean) {
  return playing ? Math.min(FILM_END, seconds + Math.max(0, delta)) : seconds;
}
