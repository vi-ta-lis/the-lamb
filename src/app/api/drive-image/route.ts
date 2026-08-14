import { NextRequest } from "next/server";

const DRIVE_ID_PATTERN = /^[A-Za-z0-9_-]+$/;
export const revalidate = 3600;

const withResourceKey = (url: string, resourceKey?: string) =>
  resourceKey ? `${url}&resourcekey=${resourceKey}` : url;

const buildCandidates = (id: string, mode: "thumb" | "view", resourceKey?: string) => {
  const candidates: string[] = [];

  if (mode === "thumb") {
    candidates.push(withResourceKey(`https://drive.google.com/thumbnail?id=${id}&sz=w1600`, resourceKey));
  }

  candidates.push(withResourceKey(`https://drive.google.com/uc?export=view&id=${id}`, resourceKey));
  candidates.push(withResourceKey(`https://drive.google.com/uc?export=download&id=${id}`, resourceKey));
  candidates.push(withResourceKey(`https://drive.usercontent.google.com/download?id=${id}&export=view&authuser=0`, resourceKey));
  candidates.push(withResourceKey(`https://drive.usercontent.google.com/download?id=${id}&export=download&authuser=0`, resourceKey));

  return candidates;
};

export async function GET(request: NextRequest) {
  const id = request.nextUrl.searchParams.get("id");
  const mode = request.nextUrl.searchParams.get("mode") === "view" ? "view" : "thumb";
  const resourceKey = request.nextUrl.searchParams.get("resourcekey") ?? undefined;

  if (!id || !DRIVE_ID_PATTERN.test(id)) {
    return new Response("Missing or invalid Google Drive file id.", { status: 400 });
  }

  const candidates = buildCandidates(id, mode, resourceKey);
  const failures: string[] = [];

  for (const candidate of candidates) {
    try {
      const upstream = await fetch(candidate, {
        cache: "force-cache",
        next: { revalidate },
        redirect: "follow",
        headers: {
          Accept: "image/*,*/*;q=0.8",
          "User-Agent": "Mozilla/5.0",
        },
      });

      if (!upstream.ok) {
        failures.push(`${upstream.status}:${candidate}`);
        continue;
      }

      const contentType = upstream.headers.get("content-type") ?? "";
      if (!contentType.startsWith("image/")) {
        failures.push(`non-image:${candidate}`);
        continue;
      }

      const body = await upstream.arrayBuffer();
      return new Response(body, {
        status: 200,
        headers: {
          "Content-Type": contentType,
          "Cache-Control": "public, max-age=3600, s-maxage=3600",
        },
      });
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      failures.push(`fetch-error:${message}:${candidate}`);
    }
  }

  return new Response(`Unable to fetch Google Drive image. Attempts: ${failures.join(" | ")}`, { status: 502 });
}
