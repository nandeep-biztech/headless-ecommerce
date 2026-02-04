import { NextRequest } from "next/server";
import client from "@/lib/apiClient";
import { CategoryAPI } from "headless-api-wrapper-types";
import { connectRedis, getDataFromRedis, setDataInRedis } from "@/cache";
import { fetchStoreDetailsFromCookies } from "@/utils/cookies";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const urlKey = searchParams.get("urlKey") ?? "";
  const storeDetails = await fetchStoreDetailsFromCookies();

  try {
    await connectRedis();

    const cacheKey = `category:urlKey=${urlKey}&storeId=${storeDetails?.storeId.toString()}`;

    // Check cache first
    const cachedResponse = await getDataFromRedis(cacheKey);
    if (cachedResponse) {
      return Response.json(cachedResponse);
    }

    const payload: Omit<CategoryAPI.BreadcrumbCategoryBody, "storeId"> = {
      categoryUrl: urlKey,
    };
    const response: CategoryAPI.BreadcrumbCategoryResponse = await (
      await client()
    )
      .request("getBreadcrumbCategories")
      .query(payload)
      .execute();

    // Cache the response
    if (response.status === "success") {
      await setDataInRedis(cacheKey, response);
    }

    return Response.json(response);
  } catch (error) {
    console.error("Failed to fetch category details:", error);
    return Response.json(
      { error: "Failed to fetch category details" },
      { status: 500 }
    );
  }
}
