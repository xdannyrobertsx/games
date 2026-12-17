// Seeded randomness that games can repeat, for tests and for daily puzzles everyone shares.
//
// mulberry32: a few lines of 32-bit integer math (Math.imul, >>>), so it adds almost nothing to the
// binary, needs no dependency (the seedrandom package would be an untyped npm dependency for scriptc),
// and gives the same sequence under Node and the scriptc binary (decision-5). Not for security.

const UINT32_RANGE: number = 4294967296;

// returns a function yielding uniform floats in [0, 1), like Math.random but repeatable
export function mulberry32(seed: number): () => number {
  let state: number = seed >>> 0;
  return (): number => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t: number = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / UINT32_RANGE;
  };
}
