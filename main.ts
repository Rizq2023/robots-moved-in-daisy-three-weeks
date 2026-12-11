// Entry for "The Robots Moved In": one line about a mower that
// stopped killing weeds and started keeping one as a pet.
//
// The joke: the mower was bought to kill dandelions. For three
// weeks it has spared the same one every mow, given it a name,
// and the owner now answers to his own machine for his own chore.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "My robot mower spared one dandelion every mow for three weeks, named it Daisy, and now I need its permission to mow my own lawn.";

// The sealed gate takes 1-240 characters of real text, one line.
const GATE_MIN = 1;
const GATE_MAX = 240;

function checkLine(text: string): void {
  if (text.length < GATE_MIN || text.length > GATE_MAX) {
    throw new Error(
      `joke must be ${GATE_MIN}-${GATE_MAX} characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("joke must not be only white space");
  }
  if (text !== text.trim()) {
    throw new Error("joke must not start or end with white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("joke must be a single line");
  }
}

checkLine(JOKE);

const outFile = join("/output", "entry.txt");
mkdirSync("/output", { recursive: true });
writeFileSync(outFile, JOKE, "utf8");

// Prove the file holds exactly the joke that passed the checks.
const written = readFileSync(outFile, "utf8");
if (written !== JOKE) {
  throw new Error("read-back mismatch: entry.txt does not hold the joke");
}
checkLine(written);
