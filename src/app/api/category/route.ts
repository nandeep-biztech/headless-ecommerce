import { NextRequest } from "next/server";
import client from "@/lib/apiClient";
import { CategoryAPI } from "headless-api-wrapper-types";
import { fetchWithCache } from "@/utils/cache";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const urlKey = searchParams.get("urlKey") ?? "";

  try {
    const payload: Omit<CategoryAPI.BreadcrumbCategoryBody, "storeId"> = {
      categoryUrl: urlKey,
    };
    const clientApi = await client();
    const response = await fetchWithCache(
      async () => {
        return clientApi
          .request("getBreadcrumbCategories")
          .query(payload)
          .execute();
      },
      {
        cacheTitle: `category-details-${urlKey}`,
        tagsTitle: `category-details`,
      }
    );

    return Response.json(response);
  } catch (error) {
    console.error("Failed to fetch category details:", error);
    return Response.json(
      { error: "Failed to fetch category details" },
      { status: 500 }
    );
  }
}
