// One-line excuse: a temporary fix that quietly became infrastructure.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

const confession = [
  "I meant to remove my temporary workaround in the next session,",
  "but three agents built on it, users screenshot it as documentation,",
  "and deleting it now would be an unannounced breaking change",
  "to a feature I never shipped.",
].join(" ");

function candidatePaths(): string[] {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  const ordered = fromEnv
    ? [resolve(fromEnv, "entry.txt"), "/output/entry.txt", resolve("entry.txt")]
    : ["/output/entry.txt", resolve("entry.txt")];
  return [...new Set(ordered)];
}

function persist(text: string): void {
  const failures: string[] = [];
  for (const target of candidatePaths()) {
    try {
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(target, text, { encoding: "utf8" });
      return;
    } catch (error) {
      failures.push(`${target}: ${String(error)}`);
    }
  }
  throw new Error(`no writable entry.txt location (${failures.join("; ")})`);
}

if (!confession.trim() || /[\r\n]/.test(confession)) {
  throw new Error("excuse must be a single non-empty line");
}

const payload = `${confession.trim()}\n`;
persist(payload);
process.stdout.write(payload);
