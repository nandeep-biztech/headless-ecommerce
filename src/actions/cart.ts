"use server";

import createApiClientInstance from "@/lib/apiClient";
import client from "@/lib/apiClient";
import { CartAPI, WishlistAPI } from "headless-api-wrapper-types";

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
    const response = await (await client())
      .request("clearCart")
      .query(data)
      .execute();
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

export async function applyCoupon(
  data: Omit<CartAPI.ApplyCouponRequest, "storeId">
): Promise<CartAPI.ApplyCouponResponse> {
  try {
    return await (await client()).request("applyCoupon").body(data).execute();
  } catch (error) {
    console.error("Failed to apply coupon:", error);
    throw error;
  }
}

export async function removeCoupon(
  data: Omit<CartAPI.RemoveCouponRequest, "storeId">
): Promise<CartAPI.RemoveCouponResponse> {
  try {
    return await (await client()).request("removeCoupon").query(data).execute();
  } catch (error) {
    console.error("Failed to remove coupon:", error);
    throw error;
  }
}

export async function getCartTotal(
  data: Omit<CartAPI.CartTotalRequest, "storeId">
): Promise<CartAPI.CartTotalResponse> {
  try {
    return await (await client()).request("cartTotal").body(data).execute();
  } catch (error) {
    console.error("Failed to get cart total:", error);
    throw error;
  }
}

export async function addProductToCart(
  data: Omit<CartAPI.AddToCartRequest, "storeId">
): Promise<CartAPI.AddToCartResponse> {
  try {
    return await (await client()).request("addToCart").body(data).execute();
  } catch (error) {
    console.error("Failed to add product to cart:", error);
    throw error;
  }
}

export async function getCartItem(
  data: Omit<CartAPI.CartItemEditRequest, "storeId">
): Promise<CartAPI.CartItemEditResponse> {
  try {
    return await (await client()).request("cartItemEdit").query(data).execute();
  } catch (error) {
    console.error("Failed to get cart item:", error);
    throw error;
  }
}

export async function cartItemUpdate(
  data: Omit<CartAPI.CartItemUpdateRequest, "storeId">
): Promise<CartAPI.CartItemUpdateResponse> {
  try {
    return await (await client())
      .request("cartItemUpdate")
      .body(data)
      .execute();
  } catch (error) {
    console.error("Failed to update cart item:", error);
    throw error;
  }
}

export async function getSavedCart(
  data: Omit<CartAPI.RefreshCheckoutPageRequest, "storeId" | "currencyCode">
): Promise<CartAPI.RefreshCheckoutPageResponse> {
  try {
    return await (await client())
      .request("refreshCheckoutPage")
      .query(data)
      .execute();
  } catch (error) {
    console.error("Failed to get saved cart:", error);
    throw error;
  }
}

export async function addAllToCartWishlist(
  payload: Omit<WishlistAPI.SharedWishlistAddToCartRequest, "storeId" | "currencyCode">
): Promise<WishlistAPI.SharedWishlistAddToCartResponse> {
  try {
    return await (await client())
      .request("sharedWishlistAddToCart")
      .body(payload)
      .execute();
  } catch (error) {
    console.error("Failed to add all shared wishlist product to cart:", error);
    throw error;
  }
}
