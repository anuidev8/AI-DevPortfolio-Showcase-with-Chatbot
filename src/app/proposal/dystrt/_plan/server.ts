import { createDecipheriv, createHmac, scryptSync, timingSafeEqual } from "crypto";
import { readFile } from "fs/promises";
import path from "path";
import { cookies } from "next/headers";
import { gate } from "./gate";

export type PlanPage = "tracker" | "marketing";

export const COOKIE = "dystrt_plan";
export const isPlanPage = (value: unknown): value is PlanPage => value === "tracker" || value === "marketing";

const same = (a: string, b: string) => {
  const digest = (value: string) => createHmac("sha256", "compare").update(value).digest();
  return timingSafeEqual(digest(a), digest(b));
};
const accessCode = () => process.env.DYSTRT_ACCESS_CODE?.trim() || "";

/** The cookie holds a signature made from the code, so changing the code signs everyone out. */
export const sessionValue = () => createHmac("sha256", accessCode()).update("dystrt-plan-v1").digest("hex");
export const codeMatches = (value: string) => Boolean(accessCode()) && same(value.trim().toUpperCase(), accessCode().toUpperCase());
export async function hasAccess() {
  const value = (await cookies()).get(COOKIE)?.value;
  return Boolean(accessCode() && value && same(value, sessionValue()));
}

// This repository is public, so the plan is committed encrypted and the access code unlocks it.
// File layout: 16 bytes salt, 12 bytes nonce, 16 bytes tag, data. Written by scripts/dystrt-plan.mjs.
const TYPES = { html: "text/html; charset=utf-8", mp4: "video/mp4", jpg: "image/jpeg" } as const;
const FILES = ["tracker.html", "marketing.html", "launch-plan.mp4", "launch-plan.jpg"];
const opened = new Map<string, Buffer>();

export async function loadFile(name: string) {
  if (!FILES.includes(name)) return undefined;
  let body = opened.get(name);
  if (!body) {
    const raw = await readFile(path.join(process.cwd(), "src/app/proposal/dystrt/_plan/files", `${name}.enc`));
    const key = scryptSync(accessCode(), raw.subarray(0, 16), 32);
    const decipher = createDecipheriv("aes-256-gcm", key, raw.subarray(16, 28));
    decipher.setAuthTag(raw.subarray(28, 44));
    body = Buffer.concat([decipher.update(raw.subarray(44)), decipher.final()]);
    opened.set(name, body);
  }
  return { type: TYPES[name.split(".")[1] as keyof typeof TYPES], body };
}

const html = (body: string, status = 200) =>
  new Response(body, {
    status,
    headers: {
      "content-type": TYPES.html,
      "cache-control": "private, no-store",
      "x-robots-tag": "noindex, nofollow",
      "referrer-policy": "same-origin",
      "x-frame-options": "SAMEORIGIN",
    },
  });

/** Serves one plan page, or the access form when the visitor has not entered the code. */
export async function renderPlan(page: PlanPage, request: Request) {
  if (!(await hasAccess())) {
    const wrong = new URL(request.url).searchParams.has("wrong");
    return html(gate(page, wrong ? "That code is not right. Check it and try again." : ""), 401);
  }
  const file = await loadFile(`${page}.html`);
  return html(file!.body.toString("utf8"));
}
