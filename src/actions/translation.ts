"use server";

import { WidgetAPI } from "headless-api-wrapper-types";
import client from "@/lib/apiClient";

export async function fetchTranslation(): Promise<WidgetAPI.LanguageTranslationResponse> {
  try {
    const clientApi = await client();
    return await clientApi.request("getLanguageTranslation").execute();

  } catch (error) {
    console.error("Error fetching translation:", error);
    return {
      status: "error",
      data: null,
    };
  }
}
