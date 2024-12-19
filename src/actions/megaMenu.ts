"use server";

import client from "@/lib/apiClient";
import { WidgetAPI } from "headless-api-wrapper-types";

export async function fetchMegaMenu(): Promise<WidgetAPI.MegaMenuResponse> {
  try {
    const response = await (await client())
      .request("getMegaMenu")
      .body({ storeId: 1 })
      .execute();
    return { data: { megaMenuHtml: response.data as string } } as WidgetAPI.MegaMenuResponse;
  } catch (error) {
    console.error("Failed to fetch banner:", error);
    return { status: "error", data: { megaMenuHtml: "" } } as WidgetAPI.MegaMenuResponse;
  }
}
