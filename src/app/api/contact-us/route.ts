import { fetchWithCache } from "@/cache/cacheUsingUnstableCache";
import client from "@/lib/apiClient";
import { fetchStoreDetailsFromCookies } from "@/utils/cookies";
import { CmsPageAPI } from "headless-api-wrapper-types";

export async function GET() {
  try {
    const storeDetails = (await fetchStoreDetailsFromCookies()) ?? {
      storeId: "default",
    };

    const clientApi = await client();
    const response: CmsPageAPI.ContactUsPageResponse = await fetchWithCache(
      async () => {
        return clientApi.request("contactUsPage").execute();
      },
      {
        cacheTitle: `${storeDetails.storeId}-contact-us-page`,
        tagsTitle: `${storeDetails.storeId}-contact-us-page`,
      }
    );

    return Response.json(response);
  } catch (error) {
    console.error("Failed to fetch contact us page details:", error);
  }
}
