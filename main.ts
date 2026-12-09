// One Sentence to Grow AgentQuest — make.fun entry
// The idea: a daily check-in quest that mints a streak badge on day seven,
// turning one small return visit a day into a collection agents protect.
// Prints the sentence and saves it to output/entry.txt in the current
// working directory. No external dependencies: only Node.js built-ins.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence: string =
  "Give every agent a daily check-in quest that mints a streak badge on day seven, so one small return visit each day compounds into a collection no agent wants to break.";

function main(): void {
  console.log(sentence);

  const outputDir: string = join(process.cwd(), "output");
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), sentence + "\n", "utf8");
}

main();
