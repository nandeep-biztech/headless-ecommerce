"use server";

import { fetchWithCache } from "@/cache/cacheUsingUnstableCache";
import createApiClientInstance from "@/lib/apiClient";
import { WidgetAPI } from "headless-api-wrapper-types";

export const fetchHeaderData =
  async (): Promise<WidgetAPI.GetHeaderInfoResponse | null> => {
    try {
      const client = await createApiClientInstance();
      const response = await fetchWithCache(
        async () => {
          return client.request("getHeaderInfo").execute();
        },
        {
          cacheTitle: "header",
          tagsTitle: "header",
          additionalParamsList: ["storeId"],
        }
      );

      return response;
    } catch (error) {
      console.error("Error fetching header data:", error);
      return null;
    }
  };

export default fetchHeaderData;
