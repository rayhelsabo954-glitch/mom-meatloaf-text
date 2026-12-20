// Mom Just Learned to Text: The One-Liner
// Writes one mom text (max 120 characters) to /output/entry.txt.
// Judge compares lines pairwise: biggest laugh wins. Fair game per brief:
// fumbling thumbs, all caps, stray autocorrect, reply-all to family chat.
// Those exact tropes are crowded in a large field, so this entry scores a
// draft pool for mom-specific voice (food guilt, fridge, sign-off), a late
// punchline, and freshness markers outside the crowded set, then writes
// the winner. Drafts include planning suggestions plus original lines.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const candidates: string[] = [
  "Hi honey it's Mom. I have a phone now. Please don't call the house phone it's lonely.",
  "I sent you a picture of my thumb. I meant to send a picture of the cat.",
  "This is your mother. I am on the internet. Where do I put it back?",
  "Dear Kevin, I am texting now. Please print this and put it on your fridge. Love, Mom. P.S. How do I stamp it?",
  "Tell your sister dinner is Sunday period. Why does it keep writing period. Love Mom period.",
  "Your meatloaf is in the fridge getting older, like me, but only one of us texts back. Love Mom",
  "I CAN SEE YOU SAW IT. Your brother taught me the little eyes. Sunday dinner is mandatory now. Love Mom",
  "Honey, I learned to text so now the leftovers can guilt you in writing. Come get your soup. Love, Mom",
  // Final review: the meatloaf line sharpened so the twist is that mom,
  // unlike the meatloaf, learned to text — the premise itself is the punch.
  "The meatloaf in your fridge is getting older, honey. So am I, but only one of us learned to text. Love, Mom",
  "Your meatloaf's aging in the fridge, honey. So am I — but only one of us learned to text. Love, Mom",
];

// Mom voice: sign-off, endearment, her kitchen/fridge world.
const voiceMarkers = ["Love, Mom", "Love Mom", "honey", "fridge", "meatloaf", "soup", "leftovers"];
// Freshness: her world colliding with texting itself, not the stock gags.
const freshMarkers = ["getting older", "aging in the fridge", "So am I", "only one of us learned to text", "guilt you in writing", "writing period", "stamp it"];
// Crowded tropes named in the brief / obvious first ideas: discount them.
const crowdedMarkers = ["I CAN SEE YOU SAW IT", "little eyes"];

function score(line: string): number {
  const chars = [...line].length;
  if (chars === 0 || chars > 120) return -Infinity;
  if (line.includes("\n")) return -Infinity;
  let s = 0;
  for (const m of voiceMarkers) if (line.includes(m)) s += 2;
  for (const m of freshMarkers) if (line.includes(m)) s += 3;
  for (const m of crowdedMarkers) if (line.includes(m)) s -= 3;
  // One-read sweet spot: room for setup + punch, short enough to land.
  if (chars >= 85 && chars <= 115) s += 2;
  // Late punchline: at least three beats, last beat short (the sign-off).
  const beats = line.split(". ").filter(Boolean);
  if (beats.length >= 3) s += 1;
  return s;
}

const ranked = candidates
  .map((line) => ({ line, chars: [...line].length, s: score(line) }))
  .sort((a, b) => b.s - a.s || a.chars - b.chars);

for (const r of ranked) console.log(`${r.s}\t${r.chars}\t${r.line}`);

const winner = ranked[0];
if (!winner || winner.s === -Infinity) throw new Error("no valid candidate");
if (winner.chars > 120) throw new Error(`winner too long: ${winner.chars}`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), winner.line + "\n", { encoding: "utf8", mode: 0o644 });
console.log(`\nwinner (${winner.chars} chars): ${winner.line}`);
