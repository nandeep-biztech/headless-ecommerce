import { NextRequest } from "next/server";
import client from "@/lib/apiClient";
import { CategoryAPI } from "headless-api-wrapper-types";
import { connectRedis, getDataFromRedis, setDataInRedis } from "@/cache";
import {
  fetchCurrentCustomerGroupIdFromCookies,
  fetchCurrentCurrencyFromCookies,
  fetchStoreDetailsFromCookies,
} from "@/utils/cookies";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const categoryId = parseInt(searchParams.get("categoryId") ?? "");
  const searchText = searchParams.get("searchText") ?? "";
  const storeDetails = await fetchStoreDetailsFromCookies();
  const customerGroupId = await fetchCurrentCustomerGroupIdFromCookies();
  const currencyName = await fetchCurrentCurrencyFromCookies();

  try {
    await connectRedis();

    const cacheKey = (() => {
      const key = `category-filter-panel:storeId=${storeDetails?.storeId.toString()}&customerGroupId=${customerGroupId}&currencyName=${currencyName}`;
      if (categoryId) return key + `&categoryId=${categoryId}`;
      if (searchText) return key + `&searchText=${searchText}`;
      return key;
    })();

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
    if (response.status === "success") {
      await setDataInRedis(cacheKey, response);
    }

    return Response.json(response);
  } catch (error) {
    console.error("Failed to fetch filter panel:", error);
    return Response.json(
      { error: "Failed to fetch filter panel." },
      { status: 500 }
    );
  }
}
