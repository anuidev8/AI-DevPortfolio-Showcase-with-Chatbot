import { createDecipheriv, scryptSync } from "crypto";
import { readFile } from "fs/promises";
import path from "path";

// The pages are open to anyone with the link. The files are still committed encrypted because this
// repository is public and its history is permanent. DYSTRT_ACCESS_CODE unlocks them on the server.
// File layout: 16 bytes salt, 12 bytes nonce, 16 bytes tag, data. Written by scripts/dystrt-plan.mjs.
const opened = new Map<string, string>();

export async function renderPlan(page: "tracker" | "marketing") {
  let body = opened.get(page);
  if (!body) {
    const raw = await readFile(path.join(process.cwd(), "src/app/proposal/dystrt/_plan/files", `${page}.html.enc`));
    const key = scryptSync(process.env.DYSTRT_ACCESS_CODE?.trim() || "", raw.subarray(0, 16), 32);
    const decipher = createDecipheriv("aes-256-gcm", key, raw.subarray(16, 28));
    decipher.setAuthTag(raw.subarray(28, 44));
    body = Buffer.concat([decipher.update(raw.subarray(44)), decipher.final()]).toString("utf8");
    opened.set(page, body);
  }
  return new Response(body, {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "no-cache",
      "x-robots-tag": "noindex, nofollow",
      "x-frame-options": "SAMEORIGIN",
    },
  });
}
