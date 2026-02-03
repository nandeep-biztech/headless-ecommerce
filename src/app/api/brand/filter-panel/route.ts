import { NextRequest } from "next/server";
import client from "@/lib/apiClient";
import { connectRedis, getDataFromRedis, setDataInRedis } from "@/cache";
import {
  fetchCurrentCustomerGroupIdFromCookies,
  fetchCurrentCurrencyFromCookies,
  fetchStoreDetailsFromCookies,
} from "@/utils/cookies";
import { ArtistMarketplaceAPI } from "headless-artist-marketplace/types";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const brandUrlKey = searchParams.get("brandUrlKey") ?? "";
  const storeDetails = await fetchStoreDetailsFromCookies();
  const customerGroupId = await fetchCurrentCustomerGroupIdFromCookies();
  const currencyName = await fetchCurrentCurrencyFromCookies();

  try {
    await connectRedis();

    const cacheKey = (() => {
      const key = `brand-filter-panel:storeId=${storeDetails?.storeId.toString()}&customerGroupId=${customerGroupId}&currencyName=${currencyName}`;
      if (brandUrlKey) return key + `&brandUrlKey=${brandUrlKey}`;
      return key;
    })();
    // Check cache first
    const cachedResponse = await getDataFromRedis(cacheKey);
    if (cachedResponse) {
      return Response.json(cachedResponse);
    }
    const payload: Omit<
      ArtistMarketplaceAPI.GetBrandFilterPanelRequest,
      "storeId"
    > = {
      urlKey: brandUrlKey,
    };

    const response: ArtistMarketplaceAPI.GetBrandFilterPanelResponse = await (
      await client()
    )
      .request("getBrandFilterPanel")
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
