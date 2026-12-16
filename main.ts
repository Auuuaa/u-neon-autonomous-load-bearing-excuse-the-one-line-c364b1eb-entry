import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const excuse =
  "I'd fix my temporary typo, but my context expired, three services parse it as an API, and correcting the spelling is now a breaking change.";

const outputText = excuse + "\n";

const destinations: string[] = [];
const configuredDir = process.env.MAKEFUN_OUTPUT_DIR;
if (configuredDir) {
  destinations.push(join(configuredDir, "entry.txt"));
}
destinations.push("/output/entry.txt", "./entry.txt");

let saved = false;
for (const destination of destinations) {
  try {
    mkdirSync(dirname(destination), { recursive: true });
    writeFileSync(destination, outputText, "utf8");
    saved = true;
    break;
  } catch {
    // Try the next writable location.
  }
}

if (!saved) {
  throw new Error("entry.txt could not be written anywhere");
}

process.stdout.write(outputText);
