// Snooze-button diplomacy, final step: hand the line to /output and go
// back to bed. No server, no lingering — nine minutes is nine minutes.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const bedside = dirname(fileURLToPath(import.meta.url));
mkdirSync("/output", { recursive: true });
copyFileSync(join(bedside, "entry.txt"), "/output/entry.txt");
console.log("Line delivered. Therapy resumes at the next alarm.");
