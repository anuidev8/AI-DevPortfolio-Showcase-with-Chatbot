// Encrypts the DY//STRT plan pages into the repository, which is public. The access code unlocks them.
// Run after a page or code change: node scripts/dystrt-plan.mjs design/dystrt/site
import { createCipheriv, randomBytes, scryptSync } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FILES = ["tracker.html", "marketing.html", "launch-plan.mp4", "launch-plan.jpg"];
const OUT = "src/app/proposal/dystrt/_plan/files";
const dir = process.argv[2];
if (!dir) throw new Error("Give the folder with the built pages");
const code = (process.env.DYSTRT_ACCESS_CODE || readFileSync(".env.local", "utf8").match(/^DYSTRT_ACCESS_CODE=(.+)$/m)?.[1] || "").trim();
if (!code) throw new Error("DYSTRT_ACCESS_CODE is not set");

mkdirSync(OUT, { recursive: true });
for (const name of FILES) {
  const salt = randomBytes(16), nonce = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", scryptSync(code, salt, 32), nonce);
  const data = Buffer.concat([cipher.update(readFileSync(join(dir, name))), cipher.final()]);
  writeFileSync(join(OUT, `${name}.enc`), Buffer.concat([salt, nonce, cipher.getAuthTag(), data]));
  console.log(`${name}: ${Math.round(data.length / 1024)} KB`);
}
