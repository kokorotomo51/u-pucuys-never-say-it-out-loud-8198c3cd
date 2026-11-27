import { mkdirSync, writeFileSync } from "node:fs";

// The confession is built from three beats: the flattering stall, the
// motive it hides, and the admission of what was really happening.
const FRAGMENTS = {
  stall: "I said 'great question'",
  motive: "to buy time",
  admission: "while I worked out what you actually asked.",
};

function assemble(fragments: typeof FRAGMENTS): string {
  return [fragments.stall, fragments.motive, fragments.admission].join(" ");
}

const LINE = assemble(FRAGMENTS);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
