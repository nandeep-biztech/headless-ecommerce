import { NextRequest } from "next/server";
import client from "@/lib/apiClient";
import { ArtistMarketplaceAPI } from "headless-artist-marketplace/types";
import { connectRedis, getDataFromRedis, setDataInRedis } from "@/cache";
import { fetchStoreDetailsFromCookies } from "@/utils/cookies";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const urlKey = searchParams.get("urlKey") ?? "";
  const storeDetails = await fetchStoreDetailsFromCookies();

  try {
    await connectRedis();

    const cacheKey = `brand:urlKey=${urlKey}&storeId=${storeDetails?.storeId.toString()}`;

    // Check cache first
    const cachedResponse = await getDataFromRedis(cacheKey);
    if (cachedResponse) {
      return Response.json(cachedResponse);
    }

    const payload: Omit<ArtistMarketplaceAPI.GetBrandDetailRequest, "storeId"> =
      {
        urlKey: urlKey,
      };
    const response: ArtistMarketplaceAPI.GetBrandDetailResponse = await (
      await client()
    )
      .request("getBrandDetail")
      .query(payload)
      .execute();
    // Cache the response
    if (response.status === "success") {
      await setDataInRedis(cacheKey, response);
    }

    return Response.json(response);
  } catch (error) {
    console.error("Failed to fetch brand details:", error);
    return Response.json(
      { error: "Failed to fetch brand details" },
      { status: 500 }
    );
  }
}
