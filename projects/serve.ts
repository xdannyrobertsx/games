// Serves the project board with nothing to install: `node projects/serve.ts`, then open /kanban.
// Built-in modules only, so it downloads nothing (npx serve fetched ~7.8 MB of packages).
// /tasks.json returns every project's note and task files as raw text in one response;
// kanban.html parses the frontmatter, so the format is defined in one place.
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { createServer } from "node:http";
import type { ServerResponse } from "node:http";
import { join, resolve, sep } from "node:path";

const ROOT: string = import.meta.dirname;
// loopback only: the board is for this machine
const HOST: string = "127.0.0.1";
const PORT: number = Number(process.env.PORT ?? 3000);

type TaskFile = { file: string; text: string };
type Project = { name: string; note: string | null; tasks: TaskFile[] };

function readProjects(): Project[] {
  const folders: string[] = readdirSync(ROOT, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && existsSync(join(ROOT, entry.name, "_tasks")))
    .map((entry) => entry.name)
    .sort();
  return folders.map((name) => {
    const notePath: string = join(ROOT, name, `${name}.md`);
    const tasksDir: string = join(ROOT, name, "_tasks");
    const tasks: TaskFile[] = readdirSync(tasksDir)
      .filter((file) => file.endsWith(".md"))
      .sort()
      .map((file) => ({ file, text: readFileSync(join(tasksDir, file), "utf8") }));
    return { name, note: existsSync(notePath) ? readFileSync(notePath, "utf8") : null, tasks };
  });
}

function send(res: ServerResponse, status: number, type: string, body: string): void {
  res.writeHead(status, { "content-type": `${type}; charset=utf-8`, "cache-control": "no-store" });
  res.end(body);
}

// a markdown file inside ROOT, or null for anything else (including ../ escapes)
function markdownPath(urlPath: string): string | null {
  let decoded: string;
  try {
    decoded = decodeURIComponent(urlPath);
  } catch {
    return null;
  }
  const path: string = resolve(ROOT, "." + decoded);
  const isInside: boolean = path.startsWith(ROOT + sep);
  return isInside && path.endsWith(".md") && existsSync(path) ? path : null;
}

createServer((req, res) => {
  const urlPath: string = new URL(req.url ?? "/", "http://localhost").pathname;
  if (urlPath === "/" || urlPath === "/kanban") {
    send(res, 200, "text/html", readFileSync(join(ROOT, "kanban.html"), "utf8"));
    return;
  }
  // browsers ask for this on their own; answer empty so the console stays clean
  if (urlPath === "/favicon.ico") {
    res.writeHead(204).end();
    return;
  }
  if (urlPath === "/tasks.json") {
    send(res, 200, "application/json", JSON.stringify(readProjects()));
    return;
  }
  const path: string | null = markdownPath(urlPath);
  if (path === null) send(res, 404, "text/plain", "not found");
  else send(res, 200, "text/plain", readFileSync(path, "utf8"));
}).listen(PORT, HOST, () => {
  process.stdout.write(`board at http://${HOST}:${PORT}/kanban\n`);
});
