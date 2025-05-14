import { NextRequest } from "next/server";
import client from "@/lib/apiClient";
import { CategoryAPI } from "headless-api-wrapper-types";
import { fetchWithCache } from "@/utils/cache";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const categoryId = parseInt(searchParams.get("categoryId") ?? "");
  const searchText = searchParams.get("searchText") ?? "";

  try {
    const payload: Omit<CategoryAPI.ListingFilterSectionBody, "storeId"> = {
      ...(categoryId && { categoryId }),
      ...(searchText && { searchText }),
    };

    const clientApi = await client();
    const response = await fetchWithCache(
      async () => {
        return clientApi
          .request("listingFilterSection")
          .query(payload)
          .execute();
      },
      {
        cacheTitle: `category-filter-panel-${categoryId}-${searchText}`,
        tagsTitle: `category-filter-panel`,
      }
    );

    return Response.json(response);
  } catch (error) {
    console.error("Failed to fetch filter panel:", error);
    return Response.json(
      { error: "Failed to fetch filter panel." },
      { status: 500 }
    );
  }
}
