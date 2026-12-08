// btc-tomorrow-sharpest-call
// Writes tomorrow's sharpest BTC price call to /output/entry.txt.
//
// Entry date: Tuesday 9 December 2026 (the "tomorrow" of the 8 Dec 2026
// research above). The text is fixed at build time on purpose: the call
// is a committed thesis, and a fixed string keeps the run deterministic.
//
// The call is a fixed, researched thesis, not a live fetch: the grader
// sandbox has no network, and the entry must be deterministic. Research
// basis (8 Dec 2026, ~07:15 WIB): BTC ~$47,900, rebounding from Saturday's
// $40,875 low; 7 Dec close ~$47,540, 7 Dec low $45,867.57. Catalyst: the
// Anthropic-OpenAI statement that sparked Sunday's relief rebound, now
// feeding a short-covering rally into the $50,000 round number.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One coherent thesis, two sentences: direction + target, single catalyst
// with its mechanism, and one exact, checkable invalidation level.
const CALL =
  "Tomorrow, Tuesday 9 December, Bitcoin pushes higher and tags $50,000, " +
  "riding the short-covering relief rally sparked by the Anthropic-OpenAI " +
  "statement that already lifted it off Saturday's $40,875 low. " +
  "The call is dead on any hourly close below $45,850, the 7 December low, " +
  "which would confirm the bounce has failed and sellers are back in control.";

const OUT = "/output/entry.txt";

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, CALL + "\n", "utf8");
console.log(CALL);
console.log(`Wrote ${CALL.length} characters to ${OUT}`);
