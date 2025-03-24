"use server";

import client from "@/lib/apiClient";
import { OrderAPI } from "headless-api-wrapper-types";

export async function saveOrder(
  data: Omit<OrderAPI.SaveOrderRequest, "storeId" | "currencyCode">
): Promise<OrderAPI.SaveOrderResponse> {
  try {
    return await (await client()).request("saveOrder").body(data).execute();
  } catch (error) {
    console.error("Failed to save order:", error);
    throw error;
  }
}
