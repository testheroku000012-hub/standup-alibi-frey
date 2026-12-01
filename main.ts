import { mkdirSync, writeFileSync } from "node:fs";

const line = `Sorry I missed standup — my cat walked across my keyboard, declined the invite, and RSVP'd me to a nap instead.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`Wrote /output/entry.txt (${line.length} characters)`);
