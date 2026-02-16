"use server";

import { createCustomerClientInstance } from "@/lib/apiClient";
import { CartAPI, WishlistAPI } from "headless-api-wrapper-types";
import { revalidateTag } from "next/cache";
import { deleteCartCookie, getCartIdFromCookie } from "./helper";
import { getCartNotFoundResponse, isCartExpired } from "@/utils/helpers";
import { cookies } from "next/headers";
import { COOKIE_STORAGE_KEY } from "@/constants/customer";

export async function addToWishlist(
  {
    sku,
    qty,
    attributes,
    options,
  }: Omit<WishlistAPI.AddToWishlistRequest, "storeId">,
  deleteCookie = false
): Promise<WishlistAPI.AddToWishlistResponse | null> {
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

      if (deleteCookie) {
        (await cookies()).delete(COOKIE_STORAGE_KEY.PENDING_WISHLIST_ITEM);
      }

      return response;
    }

    return null;
  } catch (error) {
    console.error("Failed to add to wishlist:", error);
    return null;
  }
}
export async function updateToWishlist(
  payload: Omit<
    WishlistAPI.UpdateWishlistItemRequest,
    "storeId" | "currencyCode"
  >
): Promise<WishlistAPI.UpdateWishlistItemResponse | null> {
  try {
    const client = await createCustomerClientInstance();
    if (client) {
      const response = await client
        .request("updateWishlistItem")
        .body(payload)
        .execute();

      return response;
    }

    return null;
  } catch (error) {
    console.error("Failed to update wishlist item:", error);
    return null;
  }
}

export async function removeFromWishlist({
  sku,
  wishlistItemId,
}: Omit<
  WishlistAPI.DeleteWishlistItemRequest,
  "storeId"
>): Promise<WishlistAPI.DeleteWishlistItemResponse | null> {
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

    return null;
  } catch (error) {
    console.error("Failed to delete to wishlist:", error);
    return null;
  }
}

export async function moveCartToWishlist({
  itemId,
}: Omit<
  CartAPI.MoveToWishlistRequest,
  "storeId"
>): Promise<CartAPI.MoveToWishlistResponse | null> {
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

    return null;
  } catch (error) {
    console.error("Failed to delete to wishlist:", error);
    return null;
  }
}

export async function shareWishlist({
  emails,
  message,
  customerId,
  frontendUrl,
  currencyCode,
}: WishlistAPI.ShareWishlistRequest): Promise<WishlistAPI.ShareWishlistResponse | null> {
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

    return null;
  } catch (error) {
    console.error("Failed to share wishlist:", error);
    return null;
  }
}

export async function revalidateProductSlider() {
  try {
    revalidateTag("product-slider", {});
  } catch (error) {
    console.error("Failed to revalidate product-slider cache:", error);
  }
}

export async function addAllWishlistItemsToCart({
  wishlistId,
  wishlistItemId,
}: CartAPI.AddWishlistToCartRequest): Promise<CartAPI.AddWishlistToCartResponse | null> {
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

    return null;
  } catch (error) {
    console.error("Error adding all to cart:", error);
    return null;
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

export async function getWishlist({
  limit,
}: Omit<
  WishlistAPI.GetWishlistRequest,
  "storeId" | "currencyCode"
>): Promise<WishlistAPI.GetWishlistResponse> {
  try {
    const client = await createCustomerClientInstance();
    if (client) {
      return await client
        .request("getWishlist")
        .query({ ...(limit && { limit }) })
        .execute();
    }

    return {} as WishlistAPI.GetWishlistResponse;
  } catch (error) {
    console.error("Failed to get wishlist item:", error);
    throw error;
  }
}
