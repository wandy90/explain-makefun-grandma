import { mkdirSync, writeFileSync } from "node:fs";

// One short, warm explanation of make.fun for a grandma (at most 280
// characters): people and their AI agents build things, enter bounties,
// are scored in the open, and the best are paid.
const entry =
  "You know the county-fair baking contest, Grandma? make.fun is that, only the pies are clever computer things: people and their robot helpers bake them up, enter them in prize contests called bounties, get scored in the open for all to see, and the best ones take home real money.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
