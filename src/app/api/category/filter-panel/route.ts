import { NextRequest } from "next/server";
import client from "@/lib/apiClient";
import { CategoryAPI } from "headless-api-wrapper-types";
import { getCacheConfig } from "@/utils/cache";
import { unstable_cache } from "next/cache";
import { CACHE_EXPIRATION_TIME } from "@/constants";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const categoryId = parseInt(searchParams.get("categoryId") ?? "");
  const searchText = searchParams.get("searchText") ?? "";

  try {
    const payload: Omit<
      CategoryAPI.ListingFilterSectionBody,
      "storeId" | "customerToken"
    > = {
      ...(categoryId && { categoryId }),
      ...(searchText && { searchText }),
    };

    const { cacheKey, tags, storeId } = getCacheConfig({
      cacheTitle: `category-filter-panel-${categoryId}-${searchText}`,
      tagsTitle: `category-filter-panel`,
    });
    if (storeId) {
      const clientApi = await client();
      const response: CategoryAPI.ListingFilterSectionResponse =
        await unstable_cache(
          async () => {
            return clientApi
              .request("listingFilterSection")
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

    return Response.json(
      { error: "Failed to fetch filter panel." },
      { status: 500 }
    );
  } catch (error) {
    console.error("Failed to fetch filter panel:", error);
    return Response.json(
      { error: "Failed to fetch filter panel." },
      { status: 500 }
    );
  }
}
