// The easiest bounty in the world: say one word. This program
// picks its single favourite word and writes it to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// One word, chosen because it sounds exactly like what it means:
// the glorious feeling of having been cheerfully tricked.
// Revised: kept the word, sharpened the reason for picking it.
const word = ["Bam", "boozled"].join("");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", word, "utf8");
console.log(word);
