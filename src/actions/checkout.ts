"use server";

import client from "@/lib/apiClient";
import { OrderAPI } from "headless-api-wrapper-types";
import { deleteCartCookie, getCartIdFromCookie } from "./helper";
import { getCartNotFoundResponse } from "@/utils/helpers";

export async function saveOrder(
  data: Omit<OrderAPI.SaveOrderRequest, "storeId" | "currencyCode" | "cartId">
): Promise<OrderAPI.SaveOrderResponse> {
  try {
    const cartId = await getCartIdFromCookie();
    if (!cartId) return getCartNotFoundResponse();

    const response = await (
      await client()
    )
      .request("saveOrder")
      .body({ ...data, cartId })
      .execute();
    if (response?.status === "success") {
      await deleteCartCookie();
    }
    return response;
  } catch (error) {
    console.error("Failed to save order:", error);
    throw error;
  }
}
