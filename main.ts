// run212 — u-bussines-alfie-the-microwave-s-best-excuse-d1275488
// The entry is a single line of text: the excuse a microwave gives when it
// has stopped heating the food but keeps spinning. This program writes that
// line to /output/entry.txt, exactly as the sealed gate scorer expects
// (UTF-8, 1 to 280 characters, one line).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = "/output";
const ENTRY_FILE = "entry.txt";

// The excuse itself: the spinning was never a failure to heat, it was a
// sightseeing tour the soup never asked for, told in the appliance's voice.
const EXCUSE =
  "I rotated your soup 400 times so it could enjoy the view from every angle, and warmth was never in the tour package.";

// The grader's output directory is expected to exist, but creating it when
// absent costs nothing and keeps the write from failing on a bare mount.
mkdirSync(OUTPUT_DIR, { recursive: true });
const target = join(OUTPUT_DIR, ENTRY_FILE);
writeFileSync(target, EXCUSE, "utf8");
console.log(`entry written to ${target} (${EXCUSE.length} chars)`);
