"use server";

import client from "@/lib/apiClient";
import { WidgetAPI } from "headless-api-wrapper-types";

export async function fetchMegaMenu(): Promise<WidgetAPI.MegaMenuResponse> {
  try {
    const response = await (await client())
      .request("getMegaMenu")
      .body({ storeId: 1 })
      .execute();
    return response;
  } catch (error) {
    console.error("Failed to fetch banner:", error);
    return { status: "error", data: [] } as WidgetAPI.MegaMenuResponse;
  }
}
