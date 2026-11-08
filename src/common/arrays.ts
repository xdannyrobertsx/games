// Array helpers that more than one game uses.

// Array.from with a mapping arrow: as small as a push loop and fully static under scriptc 0.4.5,
// where new Array(length).fill(0) adds 4 KB to each game (#29).
export function zeros(length: number): number[] {
  return Array.from({ length }, (): number => 0);
}
