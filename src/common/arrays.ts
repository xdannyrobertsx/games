// Array helpers that more than one game uses.

// Array.from with a mapping arrow, the idiomatic form: fully static under scriptc 0.6.0, where a push
// loop would save about 3.4 KB in wordgame and nothing in 2048 (decision-29).
export function zeros(length: number): number[] {
  return Array.from({ length }, (): number => 0);
}
