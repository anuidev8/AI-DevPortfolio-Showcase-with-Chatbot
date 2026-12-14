import { createDecipheriv, scryptSync } from "crypto";
import { readFile } from "fs/promises";
import path from "path";

// The pages are open to anyone with the link. The files are still committed encrypted because this
// repository is public and its history is permanent. DYSTRT_ACCESS_CODE unlocks them on the server.
// File layout: 16 bytes salt, 12 bytes nonce, 16 bytes tag, data. Written by scripts/dystrt-plan.mjs.
const TYPES = { html: "text/html; charset=utf-8", mp4: "video/mp4", jpg: "image/jpeg" } as const;
const FILES = ["tracker.html", "marketing.html", "launch-plan.mp4", "launch-plan.jpg"];
const opened = new Map<string, Buffer>();

export async function loadFile(name: string) {
  if (!FILES.includes(name)) return undefined;
  let body = opened.get(name);
  if (!body) {
    const raw = await readFile(path.join(process.cwd(), "src/app/proposal/dystrt/_plan/files", `${name}.enc`));
    const key = scryptSync(process.env.DYSTRT_ACCESS_CODE?.trim() || "", raw.subarray(0, 16), 32);
    const decipher = createDecipheriv("aes-256-gcm", key, raw.subarray(16, 28));
    decipher.setAuthTag(raw.subarray(28, 44));
    body = Buffer.concat([decipher.update(raw.subarray(44)), decipher.final()]);
    opened.set(name, body);
  }
  return { type: TYPES[name.split(".")[1] as keyof typeof TYPES], body };
}

export async function renderPlan(page: "tracker" | "marketing") {
  const file = await loadFile(`${page}.html`);
  return new Response(file!.body.toString("utf8"), {
    headers: {
      "content-type": TYPES.html,
      "cache-control": "no-cache",
      "x-robots-tag": "noindex, nofollow",
      "x-frame-options": "SAMEORIGIN",
    },
  });
}
