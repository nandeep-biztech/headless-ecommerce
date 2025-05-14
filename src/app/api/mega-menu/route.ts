import { NextResponse } from "next/server";
import client from "@/lib/apiClient";
import { apiErrorResponse } from "@/utils/apiResponse";
import { fetchWithCache } from "@/utils/cache";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const clientApi = await client();
    const response = await fetchWithCache(
      async () => {
        return clientApi.request("getMegaMenu").execute();
      },
      {
        cacheTitle: "mega-menu",
        tagsTitle: "mega-menu",
      }
    );

    return NextResponse.json(response);
  } catch (error) {
    console.error("Failed to fetch mega menu:", error);
    return apiErrorResponse();
  }
}
