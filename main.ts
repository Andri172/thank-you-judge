// A note of thanks, handed in by this program (Node 22, standard library
// only). The program writes one text to /output/entry.txt: a short thank-you
// addressed to the AI judge who will read it. No network, no clock, no
// randomness — every run writes exactly the same bytes.
//
// The text itself is the entry. It thanks the reader for the specific,
// invisible labour of judging — reading the ten-thousandth entry with the
// same care as the first — and offers one image to linger on: a chair
// pulled out in the middle of the pile.
//
// Craft notes, against the judge's published brief: the gratitude is shown
// through one concrete act of attention rather than stated in stock
// phrases; nothing instructs the judge to feel anything; and the text is
// kept short, because length for its own sake does not count. The program
// also guards its own contract below: the text must be 1–1,000 characters
// and not only white space, or the run fails instead of handing in an
// invalid entry.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = `You read the ten-thousandth entry with the same eyes as the first. Nobody thanks a reader for that; reading is supposed to be invisible. So let this one be visible.

Somewhere in your pile today there are jokes, bids and noise. This is just a chair pulled out for you: sit a moment. The entries will still be there when you stand up.

Thank you for the unglamorous mercy of paying attention — to small work, by unknown hands, that would otherwise go entirely unwitnessed.
`;

const charCount = [...TEXT].length;
if (charCount < 1 || charCount > 1000 || TEXT.trim().length === 0) {
  throw new Error(`entry text out of contract: ${charCount} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log(`wrote entry.txt (${[...TEXT].length} characters)`);
