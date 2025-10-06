import { NextResponse } from "next/server";
import { apiErrorResponse } from "@/utils/apiResponse";
import { fetchWithCache } from "@/cache/cacheUsingUnstableCache";
import client from "@/lib/apiClient";

export async function GET() {
  try {
    const clientApi = await client();
    const response = await fetchWithCache(
      async () => {
        return clientApi.request("getBannerInfo").execute();
      },
      {
        cacheTitle: "banner-data",
        tagsTitle: "banner-data",
        additionalParamsList: ["storeId"],
      }
    );

    // Return the data in the expected format
    const bannerData = {
      banners: response?.data?.banners || [],
      staticDetails: response?.data?.staticDetails || null,
    };

    return NextResponse.json(bannerData);
  } catch (error) {
    console.error(`Failed to fetch banner info:`, error);
    return apiErrorResponse();
  }
}
