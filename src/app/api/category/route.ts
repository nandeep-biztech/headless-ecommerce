import { NextRequest } from "next/server";
import client from "@/lib/apiClient";
import { CategoryAPI } from "headless-api-wrapper-types";
import { getCacheConfig } from "@/utils/cache";
import { unstable_cache } from "next/cache";
import { CACHE_EXPIRATION_TIME } from "@/constants";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const urlKey = searchParams.get("urlKey") ?? "";

  try {
    const payload: Omit<CategoryAPI.BreadcrumbCategoryBody, "storeId"> = {
      categoryUrl: urlKey,
    };

    const { cacheKey, tags, storeId } = getCacheConfig({
      cacheTitle: `category-details-${urlKey}`,
      tagsTitle: `category-details`,
    });
    if (storeId) {
      const clientApi = await client();
      const response = await unstable_cache(
        async () => {
          return clientApi
            .request("getBreadcrumbCategories")
            .query(payload)
            .execute();
        },
        [cacheKey],
        {
          tags: tags,
          revalidate: CACHE_EXPIRATION_TIME,
        }
      )();

      return Response.json(response);
    }

    return Response.json({});
  } catch (error) {
    console.error("Failed to fetch category details:", error);
    return Response.json(
      { error: "Failed to fetch category details" },
      { status: 500 }
    );
  }
}
