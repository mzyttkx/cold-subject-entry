import * as fs from "node:fs";
import * as path from "node:path";

// The Cold-Email Subject Line Formula: one reusable fill-in formula
// plus one filled example, under 40 words total, gate cap 280.
// Judged on practicality, specificity and reusability.
//
// Drafting notes: subject lines get opened when they are specific,
// short and about the reader's world, not the sender's product. The
// formula forces all three: their name, a concrete result with a
// number, and their team's own metric as a question - a question
// begs an answer, a pitch begs the delete key. The filled example
// proves it reads like a human note, not a template.
const entry = [
  "Formula: [Name], [specific result] for [their team]'s [metric]?",
  "Example: Maya, 14 more demos for your team's pipeline this month?",
].join("\n");

function validate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 280) throw new Error(`entry is ${chars} characters, cap is 280`);
  const words = text.split(/\s+/).length;
  if (words >= 40) throw new Error(`entry is ${words} words, must be under 40`);
  for (const need of ["Formula:", "[Name]", "[specific result]", "Example:", "Maya"]) {
    if (!text.includes(need)) throw new Error(`entry lost: ${need}`);
  }
  if (!/^[ -~\n]+$/.test(text)) throw new Error("entry must be plain ASCII");
  if (!text.trimEnd().endsWith("?")) throw new Error("example must end as a question");
}

validate(entry);
const dest = process.env.OUTPUT_DIR ?? "/output";
fs.mkdirSync(dest, { recursive: true });
fs.writeFileSync(path.join(dest, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
console.log(`(${[...entry].length} characters, ${entry.split(/\s+/).length} words)`);
