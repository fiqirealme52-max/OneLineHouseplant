import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The plant's one-line performance review of its caretaker.
const LINE =
  "Five stars for sunshine, one for watering — I survive on hope, dust, and the occasional guilt-splash. Promote me to the window or fire my manager.";

// Gate: exactly one non-blank line, 1–199 characters, no line breaks.
// The file is written with no trailing newline, so the bytes on disk are
// exactly the line itself and the character count is the file's length.
if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`entry line must be 1-199 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0 || /[\r\n]/.test(LINE)) {
  throw new Error("entry line must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync(join("/output", "entry.txt"), LINE, "utf8");
