import { NextResponse } from "next/server";
import client from "@/lib/apiClient";
import { apiErrorResponse } from "@/utils/apiResponse";
import { unstable_cache } from "next/cache";
import { CACHE_EXPIRATION_TIME } from "@/constants";
import { getCacheConfig } from "@/utils/cache";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const { cacheKey, tags, storeId } = getCacheConfig({
      cacheTitle: "mega-menu",
      tagsTitle: "mega-menu",
    });
    if (!storeId) {
      return apiErrorResponse();
    } else {
      const clientApi = await client();
      const response = await unstable_cache(
        async () => {
          return clientApi.request("getMegaMenu").execute();
        },
        [cacheKey],
        {
          tags: tags,
          revalidate: CACHE_EXPIRATION_TIME,
        }
      )();
      return NextResponse.json(response);
    }
  } catch (error) {
    console.error("Failed to fetch mega menu:", error);
    return apiErrorResponse();
  }
}
