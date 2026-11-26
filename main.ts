import { mkdirSync, writeFileSync } from "node:fs";

// Funniest Cat Voicemail Greeting — program/v1.
// One fixed, deterministic line: the cat speaks in the first person,
// mid-mischief (knocking a glass off the table), gives the voicemail
// instruction (leave a message after the beep), and ends on the
// cat-specific punch: bring tuna at 4am.
// Revised down from a 141-char draft: cut "favourite", "so" and
// "or better yet," — the punch now lands faster, inside the 120-char gate.
const LINE =
  "Hi, it's the cat. I'm busy knocking your glass off the table — leave a message after the beep, or bring tuna at 4am.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
