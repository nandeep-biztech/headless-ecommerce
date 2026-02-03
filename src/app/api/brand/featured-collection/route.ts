import { NextRequest } from "next/server";
import client from "@/lib/apiClient";
import { ArtistMarketplaceAPI } from "headless-artist-marketplace/types";
import { connectRedis, getDataFromRedis, setDataInRedis } from "@/cache";
import {
  fetchCurrentCurrencyFromCookies,
  fetchCurrentCustomerGroupIdFromCookies,
  fetchStoreDetailsFromCookies,
} from "@/utils/cookies";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const brandUrlKey = searchParams.get("brandUrlKey") ?? "";
  const storeDetails = await fetchStoreDetailsFromCookies();
  const customerGroupId = await fetchCurrentCustomerGroupIdFromCookies();
  const currencyName = await fetchCurrentCurrencyFromCookies();

  try {
    await connectRedis();

    const cacheKey = `brand-featured-collection:brandUrlKey=${brandUrlKey}&storeId=${storeDetails?.storeId.toString()}&customerGroupId=${customerGroupId}&currencyName=${currencyName}`;

    // Check cache first
    const cachedResponse = await getDataFromRedis(cacheKey);
    if (cachedResponse) {
      return Response.json(cachedResponse);
    }

    const payload: Omit<
      ArtistMarketplaceAPI.GetBrandFeaturedProductsRequest,
      "storeId"
    > = {
      urlKey: brandUrlKey,
    };
    const response: ArtistMarketplaceAPI.GetBrandFeaturedProductsResponse =
      await (await client())
        .request("getBrandFeaturedProducts")
        .query(payload)
        .execute();
    // Cache the response
    if (response.status === "success") {
      await setDataInRedis(cacheKey, response);
    }

    return Response.json(response);
  } catch (error) {
    console.error("Failed to fetch brand featured products:", error);
    return Response.json(
      { error: "Failed to fetch brand featured products" },
      { status: 500 }
    );
  }
}
