/**
 * smoke-alarm-sequel
 *
 * A real-life loading tip for anyone who has ever been woken by a
 * low-battery chirp and foolishly decided it could wait until morning.
 * It cannot wait. The alarm keeps a calendar.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

/** Where the bounty runner expects the finished line to land. */
const ENTRY_DESTINATION = "/output/entry.txt";

/**
 * The whole payload: one sentence, delivered exactly as written.
 * The 3:12 a.m. timestamp is the joke's anchor — oddly precise,
 * instantly familiar, and impossible to sleep through twice.
 */
const dawnDeadlineTip: string =
  "Tip: if the smoke alarm chirps at 3:12 a.m., change its battery before dawn—it is not warning you, it is scheduling the sequel for Thursday.";

/**
 * Best-effort delivery of the tip to disk. Local runs may not be
 * allowed to create /output, and that should never stop the tip
 * from reaching stdout, so filesystem trouble is swallowed here.
 */
function stashTipOnDisk(line: string): void {
  try {
    mkdirSync(dirname(ENTRY_DESTINATION), { recursive: true });
    writeFileSync(ENTRY_DESTINATION, line, "utf8");
  } catch {
    // Read-only or missing output folder: printing below still works.
  }
}

function main(): void {
  stashTipOnDisk(dawnDeadlineTip);
  console.log(dawnDeadlineTip);
}

main();
