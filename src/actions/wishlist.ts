"use server";

import { createCustomerClientInstance } from "@/lib/apiClient";
import { CartAPI, WishlistAPI } from "headless-api-wrapper-types";
import { revalidateTag } from "next/cache";
import { deleteCartCookie, getCartIdFromCookie } from "./helper";
import { getCartNotFoundResponse, isCartExpired } from "@/utils/helpers";

export async function addToWishlist({
  sku,
  qty,
  attributes,
  options,
}: Omit<
  WishlistAPI.AddToWishlistRequest,
  "storeId"
>): Promise<WishlistAPI.AddToWishlistResponse> {
  try {
    const payload: Omit<WishlistAPI.AddToWishlistRequest, "storeId"> = {
      sku,
      qty: qty ?? 1,
      ...(attributes && { attributes }),
      ...(options && { options }),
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
export async function updateToWishlist(
  payload: Omit<
  WishlistAPI.UpdateWishlistItemRequest,
  "storeId" | "currencyCode"
>): Promise<WishlistAPI.UpdateWishlistItemResponse> {
  try {

    const client = await createCustomerClientInstance();
    if (client) {
      const response = await client
        .request("updateWishlistItem")
        .body(payload)
        .execute();

      return response;
    }

    return {} as WishlistAPI.UpdateWishlistItemResponse;
  } catch (error) {
    console.error("Failed to update wishlist item:", error);
    return {} as WishlistAPI.UpdateWishlistItemResponse;
  }
}

export async function removeFromWishlist({
  sku,
  wishlistItemId,
}: Omit<
  WishlistAPI.DeleteWishlistItemRequest,
  "storeId"
>): Promise<WishlistAPI.DeleteWishlistItemResponse> {
  try {
    const payload: Omit<WishlistAPI.DeleteWishlistItemRequest, "storeId"> = {
      sku,
      ...(wishlistItemId && { wishlistItemId }),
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
  itemId,
}: Omit<
  CartAPI.MoveToWishlistRequest,
  "storeId"
>): Promise<CartAPI.MoveToWishlistResponse> {
  try {
    const cartId = await getCartIdFromCookie();
    if (!cartId) return getCartNotFoundResponse();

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

      if (isCartExpired(response)) {
        await deleteCartCookie();
      }

      return response;
    }

    return {} as CartAPI.MoveToWishlistResponse;
  } catch (error) {
    console.error("Failed to delete to wishlist:", error);
    return {} as CartAPI.MoveToWishlistResponse;
  }
}

export async function shareWishlist({
  emails,
  message,
  customerId,
  frontendUrl,
  currencyCode,
}: WishlistAPI.ShareWishlistRequest): Promise<WishlistAPI.ShareWishlistResponse> {
  try {
    const payload: WishlistAPI.ShareWishlistRequest = {
      emails,
      message,
      customerId,
      frontendUrl,
      currencyCode,
    };

    const client = await createCustomerClientInstance();
    if (client) {
      const response = await client
        .request("shareWishlist")
        .body(payload)
        .execute();

      return response;
    }

    return {} as WishlistAPI.ShareWishlistResponse;
  } catch (error) {
    console.error("Failed to share wishlist:", error);
    return {} as WishlistAPI.ShareWishlistResponse;
  }
}

export async function revalidateProductSlider() {
  try {
    revalidateTag("product-slider");
  } catch (error) {
    console.error("Failed to revalidate product-slider cache:", error);
  }
}

export async function addAllWishlistItemsToCart({
  wishlistId,
  wishlistItemId,
}: CartAPI.AddWishlistToCartRequest): Promise<CartAPI.AddWishlistToCartResponse> {
  try {
    const payload: CartAPI.AddWishlistToCartRequest = {
      wishlistId,
      wishlistItemId,
    };

    const client = await createCustomerClientInstance();
    if (client) {
      const response = await client
        .request("addWishlistToCart")
        .body(payload)
        .execute();

      return response;
    }

    return {} as CartAPI.AddWishlistToCartResponse;
  } catch (error) {
    console.error("Error adding all to cart:", error);
    return {} as CartAPI.AddWishlistToCartResponse;
  }
}

export async function getWishlistItem(
  data: Omit<WishlistAPI.WishlistOptionsRequest, "storeId" | "currencyCode">
): Promise<WishlistAPI.WishlistOptionsResponse> {
  try {
    const client = await createCustomerClientInstance();
    if (client) {
      return await client.request("wishlistOptions").query(data).execute();
    }

    return {} as WishlistAPI.WishlistOptionsResponse;
  } catch (error) {
    console.error("Failed to get cart item:", error);
    throw error;
  }
}