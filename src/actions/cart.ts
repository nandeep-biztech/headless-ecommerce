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

export async function updateCartQuantity(
  data: Omit<CartAPI.UpdateCartRequest, "storeId">
): Promise<CartAPI.UpdateCartResponse> {
  try {
    return await (await client()).request("updateCart").body(data).execute();
  } catch (error) {
    console.error("Failed to update cart:", error);
    throw error;
  }
}

export async function clearCart(
  data: Omit<CartAPI.ClearCartRequest, "storeId">
): Promise<CartAPI.ClearCartResponse> {
  try {
    
    const response = await (await client()).request("clearCart").query(data).execute();
    return response;
  } catch (error) {
    console.error("Failed to clear cart:", error);
    throw error;
  }
}

export async function removeCartItem(
  data: Omit<CartAPI.RemoveCartItemRequest, "storeId">
): Promise<CartAPI.RemoveCartItemResponse> {
  try {
    return await (await client())
      .request("removeCartItem")
      .query(data)
      .execute();
  } catch (error) {
    console.error("Failed to remove cart item:", error);
    throw error;
  }
}
