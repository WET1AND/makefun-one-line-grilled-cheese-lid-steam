// Candidate pool: 8 recipe one-liners with different hooks - bread/cheese pairing
// first (#1 Fontina/American), named techniques (#2 cold-pan rye, #5 dry-edge,
// #7 press-and-rest), temperature trick (#4 grate the cheese cold), condiment angle
// (#3 Dijon/Comte, #6 pumpernickel/mustard), plus a weaker draft of the winner (#8).
// Pairwise ranking on specificity, twist, numbers, scene, memorability and voice:
// #3 was eliminated on self-consistency ("5-minute" title, 3 min per side = 6 min);
// #7 was over the 200-character cap.
// #2 beat #6: pumpernickel on low for 4 min/side echoed the old low-and-slow rhythm,
// while #2's cold-pan start plus 10-second press is a different, memorable mechanism.
// #2 beat #4: "grate the cheese cold" is a good hook that the remaining steps ignore.
// #2 beat #5: broiler finish is riskier advice and the wording runs long.
// #2 beat #1: #1 is crisp but 120 chars, under the 140 aim and thinner on payoff.
// #2 beat #8 (the draft): "start in a cold pan" makes the technique name literal,
// and "pull at minute 5 for a shattering crust" gives a sensory ending instead of
// a generic wire-rack rest.
// Beats: named technique -> 2 slices rye, 40g Gruyere + 25g American -> cold pan,
// medium-low -> flip at 3 min, press 10 sec, pull at minute 5 -> shattering crust.
// Numbers check: 3 + 2 = 5 minutes; 40 + 25 = 65g cheese for 2 slices.
// Old version avoided entirely: mayo, sourdough, cheddar/gruyere, 4 min/side, lid steam.
// Revision pass: the draft cooked in an already-hot pan and ended on a wire-rack rest,
// so the "cold-pan" hook was never paid off. Starting it in a cold pan and pulling at
// minute 5 "for a shattering crust" makes the technique name true and gives a crisp
// sensory last beat (197/200, still inside the 140-198 aim).
// Cap check: CAP = 200 (aim 140-198); 197 code points; guard throws if over CAP.
// Output contract: mkdirSync /output, write /output/entry.txt with text + newline,
// log "n/200" and the text.
import { mkdirSync, writeFileSync } from "node:fs";

const CAP = 200;
const text =
  "The cold-pan rye: butter 2 slices of rye, layer 40g grated Gruyère and 25g American, start in a cold pan on medium-low, flip at 3 minutes, press 10 seconds, pull at minute 5 for a shattering crust.";

const n = [...text].length;
if (n > CAP) throw new Error(`Over cap: ${n}/${CAP}`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${n}/${CAP}`);
console.log(text);
