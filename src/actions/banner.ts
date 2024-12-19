"use server";

import client from "@/lib/apiClient";
import { WidgetAPI } from "headless-api-wrapper-types";

export async function fetchBanner(): Promise<WidgetAPI.GetBannerInfoResult> {
  try {
    const response = await (await client())
      .request("getBannerInfo")
      .body({ storeId: 1 })
      .execute();
    return response.data;
  } catch (error) {
    console.error("Failed to fetch banner:", error);
    return { banners: [], staticDetails: "" } as WidgetAPI.GetBannerInfoResult;
  }
}
