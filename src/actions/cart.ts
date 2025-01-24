"use server";

import client from "@/lib/apiClient";
import { CartAPI } from "headless-api-wrapper-types";

export async function createCustomerCart(): Promise<CartAPI.CreateEmptyCartResponse> {
  try {
    return await (await client()).request("createEmptyCart").execute();
  } catch (error) {
    console.error("Failed to create customer cart:", error);
    throw error;
  }
}

export async function getCustomerCart(
  cartId: string
): Promise<CartAPI.CartItemResponse> {
  try {
    return await (await client())
      .request("cartItem")
      .query({ cartId })
      .execute();
  } catch (error) {
    console.error("Failed to get customer cart:", error);
    throw error;
  }
}
