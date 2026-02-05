import { NextRequest } from "next/server";
import client from "@/lib/apiClient";
import { ProductAPI } from "headless-api-wrapper-types";
import { connectRedis, getDataFromRedis, setDataInRedis } from "@/cache";
import { generateCacheKey } from "@/cache/product";
import {
  fetchCurrentCurrencyFromCookies,
  fetchCurrentCustomerGroupIdFromCookies,
  fetchStoreDetailsFromCookies,
} from "@/utils/cookies";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const categoryId = parseInt(searchParams.get("categoryId") ?? "");
  const searchText = searchParams.get("searchText") ?? "";
  const pageNumber = parseInt(searchParams.get("pageNumber") ?? "1");
  const sortableAttribute = searchParams.get("sortableAttribute");
  const sortOrder = searchParams.get("sortOrder");
  const pageSize = parseInt(searchParams.get("pageSize") ?? "");
  const urlKey = searchParams.get("urlKey") ?? "";
  const customerGroupId = await fetchCurrentCustomerGroupIdFromCookies();
  const currencyName = await fetchCurrentCurrencyFromCookies();
  const storeDetails = await fetchStoreDetailsFromCookies();

  // Parse filterCriteria if it exists
  const queryParams = Object.fromEntries(searchParams.entries());
  const filterCriteria: Record<string, string> = {};
  const filterRegex = /^filterCriteria\[(.*?)\]$/;

  Object.entries(queryParams).forEach(([key, value]) => {
    const match = filterRegex.exec(key);
    if (match) {
      filterCriteria[match[1]] = value;
    }
  });

  try {
    await connectRedis();

    const cacheKey = generateCacheKey("product-listing", {
      ...(urlKey && { urlKey }),
      storeId: storeDetails?.storeId.toString() ?? "",
      customerGroupId: customerGroupId.toString(),
      currencyName: currencyName ?? "",
      pageNumber,
      ...(searchText && { searchText }),
      ...(sortableAttribute && { sortableAttribute }),
      ...(sortOrder && { sortOrder }),
      pageSize,
      filters: Object.fromEntries(
        Object.entries(filterCriteria).map(([key, value]) => [key, [value]])
      ),
    });

    // Check cache first
    const cachedResponse = await getDataFromRedis(cacheKey);
    if (cachedResponse) {
      return Response.json(cachedResponse);
    }

    const payload: Omit<ProductAPI.ProductListBody, "storeId"> = {
      ...(categoryId && { categoryId }),
      pageNumber,
      pageSize,
      ...(searchText && { searchText }),
      ...(sortableAttribute && { sortableAttribute }),
      ...(sortOrder && { sortOrder }),
      ...(Object.keys(filterCriteria).length > 0 && { filterCriteria }),
    };

    const response: ProductAPI.ProductListResponse = await(await client())
      .request("getProductData")
      .query(payload)
      .execute();

    // Cache the response
    if (response.status === "success") {
      await setDataInRedis(cacheKey, response);
    }

    return Response.json(response);
  } catch (error) {
    console.error("Failed to fetch category products:", error);
    return Response.json(
      { error: "Failed to fetch category products." },
      { status: 500 }
    );
  }
}
