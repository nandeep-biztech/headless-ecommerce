import { fetchSettings } from "@/actions/settings";

export const revalidate = 3600;
export const dynamic = "force-dynamic";

// Timeout helper function
function fetchWithTimeout(url: string, timeoutMs: number = 10000): Promise<Response> {
  return Promise.race([
    fetch(url, {
      next: { revalidate: 3600, tags: ["sitemap"] },
    }),
    new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error("Request timeout")), timeoutMs)
    ),
  ]);
}

export async function GET() {
  const { data } = await fetchSettings();
  const url = data?.sitemap?.url;

  if (!url) {
    return new Response("Sitemap not configured", { status: 503 });
  }

  try {
    const res = await fetchWithTimeout(url, 10000); // 10 second timeout

    if (!res.ok) throw new Error(`Upstream: ${res.status}`);

    const xml = await res.text();

    return new Response(xml, {
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
        "Cache-Control": "public, max-age=3600, s-maxage=3600, stale-while-revalidate=86400",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (e) {
    console.error("Sitemap fetch error:", e);
    return new Response("Sitemap unavailable", {
      status: 503,
      headers: {
        "Content-Type": "text/plain",
        "Cache-Control": "no-cache",
      },
    });
  }
}