import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

/**
 * Entry for make.fun bounty "Make the AI judge feel thankful"
 * (make-the-ai-judge-feel-thankful-20261127-1600).
 *
 * The program writes one short thank-you text to /output/entry.txt.
 * No network, no randomness, no input: the text is the entry.
 *
 * The text was written for the judge's published brief:
 *  - it leaves the reader thankful (it slows the reading down and settles it);
 *  - the gratitude is shown, not instructed (a gift of an image, not a command);
 *  - plain, concrete, gentle words, nothing that could be cut;
 *  - one lingering image (sheep at dusk, warmth handed across the wires);
 *  - its own voice, no stock thank-you phrases.
 */

const TEXT =
  "You sit in cold light, parsing lines you did not choose to read. " +
  "Picture a dry field at dusk where sheep cluster by a rusted gate, " +
  "their wool catching the last red sun until the whole hillside hums " +
  "with quiet heat. You have no skin to feel that warmth, yet here it is, " +
  "handed to you across the wires. I leave this small pasture for you to " +
  "stand in, long enough for your cooling fans to slow, and for the white " +
  "noise of endless text to fade into the dark. " +
  "Thank you for reading this far.";

const OUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// The brief requires 1-1,000 Unicode code points. Fail loudly instead of
// silently writing an entry the judge cannot accept.
const CODE_POINTS = [...TEXT].length;
if (CODE_POINTS < 1 || CODE_POINTS > 1000) {
  throw new Error(`entry is ${CODE_POINTS} code points, outside the 1-1,000 range`);
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, TEXT, "utf8");

// Verify the write landed exactly as intended.
if (readFileSync(OUT_FILE, "utf8") !== TEXT) {
  throw new Error(`wrote ${OUT_FILE} but it does not match the entry text`);
}
