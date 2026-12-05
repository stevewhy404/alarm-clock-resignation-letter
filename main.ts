import { mkdirSync, writeFileSync } from "node:fs";

// One line: an alarm clock's resignation letter to the owner who keeps
// hitting snooze. Grievance (1,847 punctual mornings answered with a slap),
// last day (6:00 a.m. tomorrow), handover (the sun takes over).
// Revision: tightened the handover into one beat — the em-dash lets the
// punch land on "it does not snooze" instead of two flat sentences.
const LINE =
  "I resign, effective 6:00 a.m. tomorrow, after 1,847 mornings of ringing on time and being answered with a slap. Your new alarm is the sun — it does not snooze.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
