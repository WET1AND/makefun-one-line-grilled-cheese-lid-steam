// Candidate pool (8): mayo sourdough/60 g cheddar + 30 g gruyère/buttered low 4 min/side/water lid;
// butter rye/American + cheddar/grate cheese cold; mayo brioche/gruyère + fontina/parmesan frico;
// butter/cheddar + cream cheese/medium/mustard; mayo/cheddar + mozzarella/microwave 10 sec;
// butter white bread/cheddar + gouda/low 6 min/cast-iron press; mayo-butter potato bread/garlic powder;
// butter sourdough/cheddar + gruyère/thin apple slice.
// Ranking axes: specificity, twist, numbers, scene, memorability, voice.
// Pairwise: steam-under-lid beats frico (reliable, solves the actual cheese-before-crust problem),
// beats grated cold cheese (less distinct), beats mustard and garlic powder (cosmetic),
// beats microwave (fussy), beats press (flattens), beats cream cheese and apple (muddles brief).
// Beats: named bread, two cheeses by gram, fat on the crust, low heat with a timing cue,
// and one memorable trick that is genuinely cookable.
// Why winner: concrete detail wins over clever abstraction, and the trick does real work.
// Cap: code-point guard throws above 200; aim 160-198.
// Output contract: mkdirSync /output, write entry.txt with newline, log n/CAP plus text.
import { mkdirSync, writeFileSync } from "node:fs";

const CAP = 200;
const text = "Mayo two slices of sourdough, stack 60 g sharp cheddar and 30 g gruyère, grill in a buttered pan on low 4 min a side till deep gold, splash 1 tsp water under a lid for 30 sec to melt the cheese.";

const n = [...text].length;
if (n > CAP) {
  throw new Error(`Over cap: ${n}/${CAP}`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${n}/${CAP} ${text}`);
