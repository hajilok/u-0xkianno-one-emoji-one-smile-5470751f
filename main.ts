import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

// U+1F638 GRINNING CAT WITH SMILING EYES (exact 4 UTF-8 bytes: f0 9f 98 b8)
const CHAMPION_EMOJI = "\u{1F638}";
const EXPECTED_UTF8 = Buffer.from([0xf0, 0x9f, 0x98, 0xb8]);

function buildVerifiedPayload(text: string): Buffer {
  const codePoints = [...text];
  if (codePoints.length < 1 || codePoints.length > 8) {
    throw new Error(`Gate violation: expected 1..8 code points, got ${codePoints.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("Gate violation: payload is whitespace-only");
  }
  const encoded = Buffer.from(text, "utf8");
  if (!encoded.equals(EXPECTED_UTF8)) {
    throw new Error(`Unexpected UTF-8 bytes: ${encoded.toString("hex")}`);
  }
  return encoded;
}

function main(): void {
  const outputDir = process.argv[2] ?? "/output";
  const outputPath = join(outputDir, "entry.txt");
  const payload = buildVerifiedPayload(CHAMPION_EMOJI);

  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, payload);

  const written = readFileSync(outputPath);
  if (!written.equals(payload)) {
    throw new Error("Post-write integrity check failed");
  }
}

main();
