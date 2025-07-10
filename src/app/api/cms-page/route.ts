import { NextRequest } from "next/server";
import client from "@/lib/apiClient";
import { CmsPageAPI } from "headless-api-wrapper-types";
import { fetchWithCache } from "@/cache/cacheUsingUnstableCache";
import { fetchStoreDetailsFromCookies } from "@/utils/cookies";

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const urlKey = searchParams.get("urlKey") ?? "";

  try {
    const storeDetails = (await fetchStoreDetailsFromCookies()) ?? {
      storeId: "default",
    };

    const payload: Omit<CmsPageAPI.CmsPageRequest, "storeId"> = {
      urlKey: urlKey,
    };

    const clientApi = await client();
    const response: CmsPageAPI.CmsPageResponse = await fetchWithCache(
      async () => {
        return clientApi.request("getCmsPage").query(payload).execute();
      },
      {
        cacheTitle: `${storeDetails.storeId}-cms-page`,
        tagsTitle: `${storeDetails.storeId}-cms-page`,
      }
    );

    return Response.json(response);
  } catch (error) {
    console.error("Failed to fetch cms page details:", error);
  }
}
