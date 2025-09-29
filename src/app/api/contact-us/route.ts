import { fetchWithCache } from "@/cache/cacheUsingUnstableCache";
import client from "@/lib/apiClient";
import { CmsPageAPI } from "headless-api-wrapper-types";

export async function GET() {
  try {
    const clientApi = await client();
    const response: CmsPageAPI.ContactUsPageResponse = await fetchWithCache(
      async () => {
        return clientApi.request("contactUsPage").execute();
      },
      {
        cacheTitle: `contact-us-page`,
        tagsTitle: `contact-us-page`,
        additionalParamsList: ["storeId"],
      }
    );

    return Response.json(response);
  } catch (error) {
    console.error("Failed to fetch contact us page details:", error);
  }
}
