// Pure word game logic, kept apart from the terminal code so it can be tested.

// score a guess: 0 absent, 1 present, 2 correct (handles repeated letters properly)
export function score(guess: string, target: string): number[] {
  const result: number[] = [0, 0, 0, 0, 0];
  const left: number[] = [];
  for (let i = 0; i < 26; i++) left.push(0);
  for (let i = 0; i < 5; i++) {
    if (guess.charAt(i) === target.charAt(i)) result[i] = 2;
    else left[target.charCodeAt(i) - 97]++;
  }
  for (let i = 0; i < 5; i++) {
    if (result[i] === 2) continue;
    const c: number = guess.charCodeAt(i) - 97;
    if (left[c] > 0) {
      result[i] = 1;
      left[c]--;
    }
  }
  return result;
}

export function isLetters(s: string): boolean {
  for (let i = 0; i < s.length; i++) {
    const c: number = s.charCodeAt(i);
    if (c < 97 || c > 122) return false;
  }
  return true;
}
