import { hasAccess, loadFile } from "../../_plan/server";

export const dynamic = "force-dynamic";

/** Plan video and poster, behind the same access code. Answers byte ranges, which Safari needs to play video. */
export async function GET(request: Request, { params }: { params: Promise<{ name: string }> }) {
  if (!(await hasAccess())) return new Response("Unauthorized", { status: 401 });
  const { name } = await params;
  const file = await loadFile(name);
  if (!file) return new Response("Not found", { status: 404 });

  const size = file.body.length;
  const headers: Record<string, string> = {
    "content-type": file.type,
    "accept-ranges": "bytes",
    "cache-control": "private, max-age=3600",
  };
  const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get("range") ?? "");
  if (!range || (!range[1] && !range[2])) {
    return new Response(new Uint8Array(file.body), { headers: { ...headers, "content-length": String(size) } });
  }
  const start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
  const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
  if (start > end) return new Response(null, { status: 416, headers: { "content-range": `bytes */${size}` } });
  return new Response(new Uint8Array(file.body.subarray(start, end + 1)), {
    status: 206,
    headers: { ...headers, "content-length": String(end - start + 1), "content-range": `bytes ${start}-${end}/${size}` },
  });
}
