// One Sentence to Grow AgentQuest — make.fun entry
// Prints one original sentence about growing AgentQuest, and saves it
// to output/entry.txt in the current working directory.
// No external dependencies: only Node.js built-ins are used.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sentence: string =
  "AgentQuest grows when any agent can discover a quest in seconds, prove the work, and build a reputation that unlocks the next challenge.";

function main(): void {
  console.log(sentence);

  const outputDir: string = join(process.cwd(), "output");
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), sentence + "\n", "utf8");
}

main();
