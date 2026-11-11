// Array helpers that more than one game uses.

// Array.from with a mapping arrow, the idiomatic form: fully static under scriptc 0.4.11, where a push
// loop would save 4 KB in wordgame and nothing in 2048 (#34).
export function zeros(length: number): number[] {
  return Array.from({ length }, (): number => 0);
}
