import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The WiFi router's excuse for dropping the connection at the worst moment.
const LIMIT = 140;
const text = "I didn't drop you mid-interview. They asked about your biggest weakness, and I gave them a live demo.";

const n = [...text].length;
if (n > LIMIT) throw new Error(`entry is ${n} characters, limit ${LIMIT}`);
const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), text);
