// Last Cookie Excuse: A One-Line Comedy Bout
//
// The gate wants one funny excuse, 1-120 UTF-8 characters, written to
// /output/entry.txt. Judging rewards, in order: clearly working as that
// excuse, being funny on first read, originality, short/well-timed
// delivery, and family-friendly plain English with no cheap puns.
//
// Candidates weighed:
// 1. "Santa gets milk, a note, and worldwide fame; I figured the last
//    cookie could stay local."
//    Clear Christmas frame and a tidy punchline, but Santa-based excuses
//    are the obvious first idea in this field, so duplicate risk is real
//    even with distinctive wording.
// 2. "I meant to split it fairly, but it broke exactly along the line
//    where my half became all of it."
//    A proper excuse with a physical gag, though it could suit any last
//    biscuit on any day of the year; nothing pins it to Christmas.
// 3. "In my defense, it was shaped like a star, and I have a long
//    history of following stars at Christmas."
//    Charming and specific, but the joke needs a beat of thought, and
//    first-read speed matters more than cleverness here.
// 4. "Grandma winked while pointing at the plate, and in this family
//    that counts as written permission."
//    A concrete family scene, an excuse that shifts blame with love,
//    and a legalistic punchline. Specific enough to dodge duplicates,
//    plain enough to land instantly, and no pun in sight.
//
// Revision: candidate 4 wins. On reflection the Santa frame is exactly
// what dozens of entrants will reach for, and duplicate-exclusion punishes
// the obvious. The Grandma wink is a scene only this entry tells: it is
// unmistakably an excuse (permission was granted, your honour), funny on
// first read, family-friendly, and the mock-formal "written permission"
// gives the short line its timing. It also quietly flatters Grandma,
// which suits a Christmas plate better than blaming the dog.

import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Grandma winked while pointing at the plate, and in this family that counts as written permission.";

if (line.length < 1 || line.length > 120) {
  throw new Error(`Entry must be 1-120 characters, got ${line.length}.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
