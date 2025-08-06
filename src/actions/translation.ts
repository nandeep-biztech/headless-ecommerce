"use server";

import { WidgetAPI } from "headless-api-wrapper-types";
import client from "@/lib/apiClient";
import { fetchWithCache } from "@/cache/cacheUsingUnstableCache";

export async function fetchTranslation(): Promise<WidgetAPI.LanguageTranslationResponse> {
  try {
    const clientApi = await client();
    const response = await fetchWithCache(
      async () => {
        return clientApi.request("getLanguageTranslation").execute();
      },
      {
        cacheTitle: "translation",
        tagsTitle: "translation",
      }
    );

    return response;
  } catch (error) {
    console.error("Error fetching translation:", error);
    return {
      status: "error",
      data: null,
    };
  }
}
