// One prompt template for consistent small-product catalog photos.
//
// Design choice that matters: camera distance is NOT a fixed number.
// A fixed 1m only frames one product size correctly, so distance is
// expressed as a multiple of the product's longest dimension. Scale
// the distance with the product and the 80%-of-frame composition
// survives from a bicycle bell to a shoebox, SKU after SKU.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The reusable template, one locked photographic decision per segment:
// backdrop, framing, lighting, lens, angle, scaled distance, finish.
const templateSegments: string[] = [
  'FORMULA: "Studio product photo of [PRODUCT + material + color + size],',
  "centered on seamless [matte white/pastel] backdrop, fills 80% of frame,",
  "softbox 45 degrees left, 5500K daylight, white fill card right, 2:1 ratio,",
  "85mm lens at f/8, camera 30 degrees above,",
  "distance = 4.5x product's longest dimension (scaled per product, never fixed, keeping 80% framing),",
  "sharp focus edge-to-edge, soft shadow under base, true-to-life colors,",
  "square 1:1, 2048x2048, no props/text/hands/reflections,",
  'e-commerce catalog style, reusable for every SKU."',
];

const templateLine = templateSegments.join(" ");

// Proof the template works on a small, non-stock product: a brass
// bicycle bell. Its longest dimension is 5.5cm, so the scaled rule
// puts the camera at 4.5 x 5.5cm, about 25cm — nowhere near a fixed
// 1m, yet the bell still fills the same 80% of the frame.
const exampleSegments: string[] = [
  'FILLED: "...of a 55mm-wide polished brass bicycle bell, 4cm tall,',
  "black steel handlebar clamp, warm-white backdrop,",
  "softbox 45 degrees left, 5500K, 85mm f/8,",
  '30 degrees above at 25cm (4.5x5.5cm), soft shadow, 1:1 catalog style."',
];

const entry = [templateLine, exampleSegments.join(" ")].join("\n");

// Gate guardrails: 780-character cap (aim 663-780), under 120 words.
const charCount = entry.length;
const wordCount = entry.split(/\s+/).filter(Boolean).length;
if (charCount < 663 || charCount > 780) {
  throw new Error(`entry is ${charCount} chars, outside 663-780 gate`);
}
if (wordCount >= 120) {
  throw new Error(`entry is ${wordCount} words, gate is under 120`);
}
console.error(`gate ok: ${charCount} chars, ${wordCount} words`);

function saveEntry(text: string): string {
  const destinations = ["/output/entry.txt", "./output/entry.txt"];
  for (const destination of destinations) {
    try {
      mkdirSync(dirname(destination), { recursive: true });
      writeFileSync(destination, text, "utf8");
      return destination;
    } catch {
      // Primary path unavailable in this environment; try fallback.
    }
  }
  throw new Error("entry.txt could not be written to any destination");
}

const savedTo = saveEntry(entry);
process.stdout.write(entry + "\n");
console.error(`saved ${entry.length} chars to ${savedTo}`);
