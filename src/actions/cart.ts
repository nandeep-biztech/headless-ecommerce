"use server";

import client from "@/lib/apiClient";
import {
  createCartCookie,
  deleteCartCookie,
  getCartIdFromCookie,
} from "@/actions/helper";
import { CartAPI, WishlistAPI } from "headless-api-wrapper-types";
import { getCartNotFoundResponse, isCartExpired } from "@/utils/helpers";

export async function createCustomerCart(
  forceCreate: boolean
): Promise<CartAPI.CreateEmptyCartResponse> {
  console.log("createCustomerCart", forceCreate);
  try {
    const cartId = await getCartIdFromCookie();
    console.log("cartId", cartId);
    if (cartId && !forceCreate) {
      return { status: "success", message: "", cartId };
    }

    const response = await (await client())
      .request("createEmptyCart")
      .execute();
    console.log("createCustomerCart response", response);
    await createCartCookie(response.cartId);

    return response;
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
  data: Omit<CartAPI.UpdateCartRequest, "storeId" | "cartId">
): Promise<CartAPI.UpdateCartResponse> {
  try {
    const cartId = await getCartIdFromCookie();
    if (!cartId) return getCartNotFoundResponse();

    const response = await (
      await client()
    )
      .request("updateCart")
      .body({ ...data, cartId })
      .execute();

    if (isCartExpired(response)) {
      await deleteCartCookie();
    }
    return response;
  } catch (error) {
    console.error("Failed to update cart:", error);
    throw error;
  }
}

export async function clearCart(): Promise<CartAPI.ClearCartResponse> {
  try {
    const cartId = await getCartIdFromCookie();
    if (!cartId) return getCartNotFoundResponse();

    const response = await (await client())
      .request("clearCart")
      .query({ cartId })
      .execute();

    if (isCartExpired(response)) {
      await deleteCartCookie();
    }
    return response;
  } catch (error) {
    console.error("Failed to clear cart:", error);
    throw error;
  }
}

export async function removeCartItem(
  data: Omit<CartAPI.RemoveCartItemRequest, "storeId" | "cartId">
): Promise<CartAPI.RemoveCartItemResponse> {
  try {
    const cartId = await getCartIdFromCookie();
    if (!cartId) return getCartNotFoundResponse();

    const response = await (
      await client()
    )
      .request("removeCartItem")
      .query({ ...data, cartId })
      .execute();

    if (isCartExpired(response)) {
      await deleteCartCookie();
    }

    return response;
  } catch (error) {
    console.error("Failed to remove cart item:", error);
    throw error;
  }
}

export async function applyCoupon(
  data: Omit<CartAPI.ApplyCouponRequest, "storeId" | "cartId">
): Promise<CartAPI.ApplyCouponResponse> {
  try {
    const cartId = await getCartIdFromCookie();
    if (!cartId) return getCartNotFoundResponse();

    const response = await (
      await client()
    )
      .request("applyCoupon")
      .body({ ...data, cartId })
      .execute();

    if (isCartExpired(response)) {
      await deleteCartCookie();
    }

    return response;
  } catch (error) {
    console.error("Failed to apply coupon:", error);
    throw error;
  }
}

export async function removeCoupon(
  data: Omit<CartAPI.RemoveCouponRequest, "storeId" | "cartId">
): Promise<CartAPI.RemoveCouponResponse> {
  try {
    const cartId = await getCartIdFromCookie();
    if (!cartId) return getCartNotFoundResponse();

    const response = await (
      await client()
    )
      .request("removeCoupon")
      .query({ ...data, cartId })
      .execute();

    if (isCartExpired(response)) {
      await deleteCartCookie();
    }

    return response;
  } catch (error) {
    console.error("Failed to remove coupon:", error);
    throw error;
  }
}

export async function getCartTotal(
  data: Omit<CartAPI.CartTotalRequest, "storeId" | "cartId">
): Promise<CartAPI.CartTotalResponse> {
  try {
    const cartId = await getCartIdFromCookie();
    if (!cartId) return getCartNotFoundResponse();

    const response = await (
      await client()
    )
      .request("cartTotal")
      .body({ ...data, cartId })
      .execute();

    if (isCartExpired(response)) {
      await deleteCartCookie();
    }

    return response;
  } catch (error) {
    console.error("Failed to get cart total:", error);
    throw error;
  }
}

export async function addProductToCart(
  data: Omit<CartAPI.AddToCartRequest, "storeId" | "cartId">
): Promise<CartAPI.AddToCartResponse> {
  try {
    const cartId = await getCartIdFromCookie();
    if (!cartId)
      return {
        ...getCartNotFoundResponse(),
        cartId: "",
      };

    return await (
      await client()
    )
      .request("addToCart")
      .body({ ...data, cartId })
      .execute();
  } catch (error) {
    console.error("Failed to add product to cart:", error);
    throw error;
  }
}

export async function getCartItem(
  data: Omit<CartAPI.CartItemEditRequest, "storeId" | "cartId">
): Promise<CartAPI.CartItemEditResponse> {
  try {
    const cartId = await getCartIdFromCookie();
    if (!cartId) return getCartNotFoundResponse();

    const response = await (
      await client()
    )
      .request("cartItemEdit")
      .query({ ...data, cartId })
      .execute();
    if (isCartExpired(response)) {
      await deleteCartCookie();
    }

    return response;
  } catch (error) {
    console.error("Failed to get cart item:", error);
    throw error;
  }
}

export async function cartItemUpdate(
  data: Omit<CartAPI.CartItemUpdateRequest, "storeId" | "cartId">
): Promise<CartAPI.CartItemUpdateResponse> {
  try {
    const cartId = await getCartIdFromCookie();
    if (!cartId) return getCartNotFoundResponse();

    const response = await (
      await client()
    )
      .request("cartItemUpdate")
      .body({ ...data, cartId })
      .execute();
    if (isCartExpired(response)) {
      await deleteCartCookie();
    }

    return response;
  } catch (error) {
    console.error("Failed to update cart item:", error);
    throw error;
  }
}

export async function getSavedCart(): Promise<CartAPI.RefreshCheckoutPageResponse> {
  try {
    const cartId = await getCartIdFromCookie();
    if (!cartId) return getCartNotFoundResponse();

    const response = await (await client())
      .request("refreshCheckoutPage")
      .query({ cartId })
      .execute();
    if (isCartExpired(response)) {
      await deleteCartCookie();
    }

    return response;
  } catch (error) {
    console.error("Failed to get saved cart:", error);
    throw error;
  }
}

export async function addAllToCartWishlist(
  payload: Omit<WishlistAPI.SharedWishlistAddToCartRequest, "cartId" | "storeId" | "currencyCode">
): Promise<WishlistAPI.SharedWishlistAddToCartResponse> {
  try {
    const cartId = await getCartIdFromCookie();
    if (!cartId) return getCartNotFoundResponse();

    return await (await client())
      .request("sharedWishlistAddToCart")
      .body({...payload, cartId })
      .execute();
  } catch (error) {
    console.error("Failed to add all shared wishlist product to cart:", error);
    throw error;
  }
}
