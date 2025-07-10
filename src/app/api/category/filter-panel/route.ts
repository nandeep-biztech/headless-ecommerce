import { NextRequest } from "next/server";
import client from "@/lib/apiClient";
import { CategoryAPI } from "headless-api-wrapper-types";
import { connectRedis, getDataFromRedis, setDataInRedis } from "@/cache";
import { generateCacheKey } from "@/cache/product";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const categoryId = parseInt(searchParams.get("categoryId") ?? "");
  const searchText = searchParams.get("searchText") ?? "";
  const storeId = searchParams.get("storeId");
  const customerGroupId = searchParams.get("customerGroupId") ?? "";
  const currencyName = searchParams.get("currencyName");
  const urlKey = searchParams.get("urlKey") ?? "";

  try {
    await connectRedis();

    const cacheKey = generateCacheKey("category-filter-panel", {
      urlKey: urlKey || undefined,
      storeId: storeId ?? "",
      customerGroupId,
      currencyName: currencyName ?? "",
    });

    // Check cache first
    const cachedResponse = await getDataFromRedis(cacheKey);
    if (cachedResponse) {
      return Response.json(cachedResponse);
    }

    const payload: Omit<CategoryAPI.ListingFilterSectionBody, "storeId"> = {
      ...(categoryId && { categoryId }),
      ...(searchText && { searchText }),
    };

    const response: CategoryAPI.ListingFilterSectionResponse = await (
      await client()
    )
      .request("listingFilterSection")
      .query(payload)
      .execute();

    // Cache the response
    await setDataInRedis(cacheKey, response);

    return Response.json(response);
  } catch (error) {
    console.error("Failed to fetch filter panel:", error);
    return Response.json(
      { error: "Failed to fetch filter panel." },
      { status: 500 }
    );
  }
}
