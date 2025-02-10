"use server";

import { createCustomerClientInstance } from "@/lib/apiClient";
import {
  ApiResponse,
  CartAPI,
  ProductAPI,
  WishlistAPI,
} from "headless-api-wrapper-types";

interface WishlistResponse {
  wishlistId: string;
  items: ProductAPI.Product[];
  pagination: ProductAPI.Pagination;
}

export async function getWishlist(): Promise<ApiResponse<WishlistResponse>> {
  try {
    const response = await fetch(`/api/wishlist`);
    const data: ApiResponse<WishlistResponse> = await response.json();

    return data;
  } catch (error) {
    console.error("Failed to fetch wishlist:", error);
    return {} as ApiResponse<WishlistResponse>;
  }
}

export async function addToWishlist({
  sku,
  qty,
  configurableOptions,
  customOptions,
}: Omit<
  WishlistAPI.AddToWishlistRequest,
  "storeId"
>): Promise<WishlistAPI.AddToWishlistResponse> {
  try {
    const payload: Omit<WishlistAPI.AddToWishlistRequest, "storeId"> = {
      sku,
      qty: qty ?? 1,
      ...(configurableOptions && { configurableOptions }),
      ...(customOptions && { customOptions }),
    };

    const client = await createCustomerClientInstance();
    if (client) {
      const response = await client
        .request("addToWishlist")
        .body(payload)
        .execute();

      return response;
    }

    return {} as WishlistAPI.AddToWishlistResponse;
  } catch (error) {
    console.error("Failed to add to wishlist:", error);
    return {} as WishlistAPI.AddToWishlistResponse;
  }
}

export async function removeFromWishlist({
  sku,
}: Omit<
  WishlistAPI.DeleteWishlistItemRequest,
  "storeId"
>): Promise<WishlistAPI.DeleteWishlistItemResponse> {
  try {
    const payload: Omit<WishlistAPI.DeleteWishlistItemRequest, "storeId"> = {
      sku,
    };

    const client = await createCustomerClientInstance();
    if (client) {
      const response = await client
        .request("deleteWishlistItem")
        .query(payload)
        .execute();

      return response;
    }

    return {} as WishlistAPI.DeleteWishlistItemResponse;
  } catch (error) {
    console.error("Failed to delete to wishlist:", error);
    return {} as WishlistAPI.DeleteWishlistItemResponse;
  }
}

export async function moveCartToWishlist({
  cartId,
  itemId,
}: Omit<
  CartAPI.MoveToWishlistRequest,
  "storeId"
>): Promise<CartAPI.MoveToWishlistResponse> {
  try {
    const payload: Omit<CartAPI.MoveToWishlistRequest, "storeId"> = {
      cartId,
      itemId,
    };

    const client = await createCustomerClientInstance();
    if (client) {
      const response = await client
        .request("moveToWishlist")
        .body(payload)
        .execute();

      return response;
    }

    return {} as CartAPI.MoveToWishlistResponse;
  } catch (error) {
    console.error("Failed to delete to wishlist:", error);
    return {} as CartAPI.MoveToWishlistResponse;
  }
}
