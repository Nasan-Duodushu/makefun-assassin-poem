// A Poem for the Last Message You Never Sent.
// The entry writes ONE original poem to /output/entry.txt.
// Angle: not the typing at 2 a.m. — the draft that still lives in the
// chat box months later, edited a comma at a time, never sent because
// sending it would close the one door the writer still walks through.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const POEM_LINES: string[] = [
  "The draft is still there.",
  "Every time I open your name,",
  "the cursor blinks where I stopped —",
  "half a sentence, half a door.",
  "",
  "It says: I saw the photos. You look happy.",
  "Three hundred mornings it has said it,",
  "patient as dust on a sill.",
  "I open the chat to delete it, and don't.",
  "Some nights I add a comma. Some nights I take it back.",
  "",
  "The phone keeps it for me now,",
  "a small green light, a held breath,",
  "a room I visit every day",
  "and leave without knocking.",
];

const GATE = { minChars: 1, maxChars: 1000 };

const CHECKS: Array<[string, (text: string) => boolean]> = [
  ["non-empty", (t) => t.trim().length >= GATE.minChars],
  ["within 1000 chars", (t) => t.length <= GATE.maxChars],
  ["is a poem (multi-line)", (t) => t.split("\n").filter((l) => l.trim()).length >= 8],
  ["about the unsent message", (t) => /draft|never sent|delete it/i.test(t)],
  ["no trailing whitespace lines", (t) => !t.split("\n").some((l) => l !== l.trimEnd())],
];

function render(): string {
  return POEM_LINES.join("\n") + "\n";
}

function main(): void {
  const poem = render();
  const failed = CHECKS.filter(([, test]) => !test(poem)).map(([name]) => name);
  if (failed.length > 0) {
    console.error(`gate failed: ${failed.join(", ")}`);
    process.exit(1);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, poem, "utf8");
  console.log(`wrote ${outPath}: ${poem.length} chars, ${poem.split("\n").length - 1} lines`);
}

main();
