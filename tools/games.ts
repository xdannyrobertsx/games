// Building, checking and running the games by name. A game is a directory in src/ with a main.ts,
// so adding one needs no change here or in package.json (decision-18).
// usage: npm run build -- [game...]       stripped binaries in bin/, with their sizes
//        npm run coverage -- [game...]    fails unless each compiles fully static
//        npm run dev -- <game> [args...]  plays one in Node
// With no games named, build and coverage take every game. npm puts the pinned scriptc on the PATH.
import { spawnSync } from "node:child_process";
import { existsSync, readdirSync, statSync } from "node:fs";

const GAMES: string[] = readdirSync("src")
  .filter((name) => existsSync(`src/${name}/main.ts`))
  .sort();

const [command, ...rest] = process.argv.slice(2);
if (command === "build") forEachGame(rest, build);
else if (command === "coverage") forEachGame(rest, coverage);
else if (command === "dev") dev(rest);
else fail("usage: node tools/games.ts build|coverage [game...] | dev <game> [args...]");

function forEachGame(names: string[], action: (game: string) => void): void {
  const games: string[] = names.length === 0 ? GAMES : names;
  games.forEach(checkGame);
  games.forEach(action);
}

function build(game: string): void {
  run("scriptc", ["build", `src/${game}/main.ts`, "-o", `bin/${game}`, "--strip"]);
  process.stdout.write(`${statSync(`bin/${game}`).size} bin/${game}\n`);
}

function coverage(game: string): void {
  run("scriptc", ["coverage", `src/${game}/main.ts`, "--fail-on", "dynamic"]);
}

function dev([game, ...args]: string[]): void {
  if (game === undefined) fail("name a game to play: " + GAMES.join(", "));
  checkGame(game);
  run(process.execPath, [`src/${game}/main.ts`, ...args]);
}

function checkGame(game: string): void {
  if (!GAMES.includes(game)) fail(`no game named ${game}; the games are ${GAMES.join(", ")}`);
}

// Runs a command on this terminal and stops at the first failure, passing its status on. A command
// that can't start says why: run outside npm, scriptc isn't on the PATH.
function run(file: string, args: string[]): void {
  const result = spawnSync(file, args, { stdio: "inherit" });
  if (result.error !== undefined) fail(`${file}: ${result.error.message} (run it through npm run)`);
  if (result.status !== 0) process.exit(result.status ?? 1);
}

function fail(message: string): never {
  process.stderr.write(message + "\n");
  process.exit(2);
}
