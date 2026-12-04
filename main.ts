import { mkdirSync, writeFileSync } from "node:fs";

// One line written as a patch note for Planet Earth version 2.0, deadpan as a changelog.
const line = "Earth v2.0 patch notes: Fixed the bug where weekends rendered at half speed; workdays still render at double speed. We're looking into it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
