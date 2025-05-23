"use client";

import {
  addAllWishlistItemsToCart,
  addToWishlist,
  updateToWishlist,
  getWishlistItem,
  moveCartToWishlist,
  removeFromWishlist,
  shareWishlist,
  getWishlist,
} from "@/actions/wishlist";
import { API_ROUTES } from "@/constants/apiRoutes";
import { ROUTES } from "@/constants/route";
import { useCustomerInfo } from "@/contexts/CustomerContext";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useWishlistItems } from "@/contexts/WishlistContext";
import { fetchClient } from "@/lib/fetchClient";
import { CartAPI, WishlistAPI } from "headless-api-wrapper-types";
import { useCartDetails } from "@/contexts/CartContext";
import {
  useAlert,
  useMultipleAlerts,
} from "headless-ui-components/Utilities/Alert";
import { useState } from "react";
import { isCartExpired } from "@/utils/helpers";
import { useRouter } from "next/navigation";

export const useWishlist = () => {
  const { localization, storeURL } = useLocalization();
  const { showAlert, clearAlert, alert } = useAlert();
  const {
    showAlerts: setCartErrors,
    alerts: addToCartErrors,
    clearAlert: clearCartError,
    clearAllAlerts: clearAllCartErrors,
  } = useMultipleAlerts();
  const { setWishlistCount, setWishlistItems } = useWishlistItems();
  const { isLoggedIn } = useCustomerInfo();
  const { refetchCartDetails } = useCartDetails();
  const router = useRouter();
  const [isAddingAllItemsToCart, setIsAddingAllItemsToCart] = useState(false);

  const handleEmptyResponse = (): boolean => {
    showAlert(
      localization.messages.wishlist.notLoggedIn,
      "info",
      `${storeURL}${ROUTES.LOGIN}`,
      localization.messages.wishlist.loginNow,
      localization.messages.wishlist.toContinue
    );
    return false;
  };

  const addItemToWishlist = async (
    payload: Omit<WishlistAPI.AddToWishlistRequest, "storeId">,
    isFromDetail = false,
    reset?: () => void
  ): Promise<boolean> => {
    clearAlert();

    // Check login status early to avoid unnecessary API calls
    if (!isLoggedIn) {
      return handleEmptyResponse();
    }

    try {
      const response = await addToWishlist(payload);

      if (!response) {
        reset?.();
        return handleEmptyResponse();
      }

      if (response.status === "success") {
        if (isFromDetail) {
          showAlert(
            localization.messages.wishlist.addToWishlistSuccess ??
              response.message,
            "success"
          );
        }
        reset?.(); // Call reset only if defined
        await fetchWishlistCount();
        return true;
      }

      showAlert(
        response.message ?? localization.messages.wishlist.addToWishlistError,
        "error"
      );
      return false;
    } catch (error) {
      console.error("Error adding product to wishlist:", error);
      showAlert(localization.messages.general.unexpectedError, "error");
      return false;
    }
  };

  const updateItemToWishlist = async (
    payload: Omit<
      WishlistAPI.UpdateWishlistItemRequest,
      "storeId" | "currencyCode"
    >,
    reset?: () => void
  ): Promise<boolean> => {
    clearAlert();

    // Check login status early to avoid unnecessary API calls
    if (!isLoggedIn) {
      return handleEmptyResponse();
    }

    try {
      const response = await updateToWishlist(payload);

      if (!response) {
        reset?.();
        return handleEmptyResponse();
      }

      if (response.status === "success") {
        showAlert(
          localization.messages.wishlist.updateToWishlistSuccess ??
            response.message,
          "success"
        );

        router.replace(window.location.pathname); // ✅ Ensures all query params are removed

        reset?.(); // ✅ Calls reset only if defined
        await fetchWishlistCount();
        return true;
      }

      showAlert(
        response.message ??
          localization.messages.wishlist.updateToWishlistError,
        "error"
      );
      return false;
    } catch (error) {
      console.error("Error updating product in wishlist:", error);
      showAlert(localization.messages.general.unexpectedError, "error");
      return false;
    }
  };

  const removeItemFromWishlist = async (
    payload: Omit<WishlistAPI.DeleteWishlistItemRequest, "storeId">
  ): Promise<boolean> => {
    clearAlert();
    try {
      const response = await removeFromWishlist(payload);

      if (!response) {
        return handleEmptyResponse();
      }

      if (response?.status === "success") {
        await fetchWishlistCount();
        return true;
      } else {
        showAlert(
          response.message ??
            localization.messages.wishlist.removeFromWishlistError,
          "error"
        );
        return false;
      }
    } catch (error) {
      console.error("Error removing product from wishlist:", error);
      showAlert(localization.messages.general.unexpectedError, "error");
      return false;
    }
  };

  const shareWishlistItems = async (
    payload: WishlistAPI.ShareWishlistRequest
  ): Promise<boolean> => {
    clearAlert();
    try {
      const response = await shareWishlist(payload);

      if (!response) {
        return handleEmptyResponse();
      }

      if (response?.status === "success") {
        showAlert(
          localization.messages.wishlist.shareWishlistSuccess ??
            response.message,
          "success"
        );
        return true;
      } else {
        showAlert(
          response.message ??
            localization.messages.wishlist.shareWishlistFailure,
          "error"
        );
        return false;
      }
    } catch (error) {
      console.error("Error sharing wishlist items:", error);
      showAlert(localization.messages.general.unexpectedError, "error");
      return false;
    }
  };

  const fetchWishlistCount = async () => {
    try {
      const response: WishlistAPI.WishlistCountResponse = await fetchClient
        .endpoint(API_ROUTES.GET_WISHLIST_COUNT)
        .get();
      setWishlistCount(response.data?.count ?? null);
      setWishlistItems(response.data?.sku ?? []);
    } catch (error) {
      console.error("Failed to fetch wishlist count:", error);
    }
  };

  const moveItemToWishlist = async (item: CartAPI.Item) => {
    clearAlert();

    if (!isLoggedIn) {
      return handleEmptyResponse();
    }

    try {
      const response = await moveCartToWishlist({
        itemId: item.itemId,
      });

      if (!response) {
        return handleEmptyResponse();
      }

      if (response?.status === "success") {
        showAlert(
          localization.messages.cart.moveToWishlistSuccess ?? response.message,
          "success"
        );
        await Promise.all([fetchWishlistCount(), refetchCartDetails()]);
      } else if (isCartExpired(response)) {
        showAlert(
          response.message ?? localization.messages.cart.moveToWishlistError,
          "error"
        );
        window.location.reload();
      } else {
        showAlert(
          response.message ?? localization.messages.cart.moveToWishlistError,
          "error"
        );
      }
    } catch (error) {
      console.error("Error moving product to wishlist:", error);
      showAlert(localization.messages.general.unexpectedError, "error");
    }
  };

  const addAllItemsToCart = async (
    payload: CartAPI.AddWishlistToCartRequest
  ) => {
    if (!isLoggedIn) {
      return handleEmptyResponse();
    }

    setIsAddingAllItemsToCart(true);
    try {
      const response = await addAllWishlistItemsToCart(payload);

      if (!response) {
        setIsAddingAllItemsToCart(false);
        return handleEmptyResponse();
      }

      if (response?.status === "success") {
        showAlert(response?.message ?? "", "success");
      }

      if (response?.status === "failure" && response.data?.success?.length) {
        showAlert(response.data?.success[0] ?? "", "success");
      }

      if (response?.status === "failure" && response.data?.errors?.length) {
        setCartErrors(response.data.errors, "error");
      }

      if (response.data?.success?.length || response.data?.errors?.length) {
        await fetchWishlistCount();
        return await getWishlist();
      }
    } catch (error) {
      console.error("Error adding all to cart:", error);
      showAlert(localization.messages.general.unexpectedError, "error");
    } finally {
      setIsAddingAllItemsToCart(false);
    }
  };

  const fetchWishlistItem = async (itemId: number) => {
    try {
      const response = await getWishlistItem({
        wishlistItemId: itemId,
      });
      if (response?.status === "success") {
        return response.data;
      }
    } catch (error) {
      console.error("Failed to fetch wishlist items:", error);
      throw error;
    }
  };

  return {
    addItemToWishlist,
    updateItemToWishlist,
    removeItemFromWishlist,
    shareWishlistItems,
    alert,
    clearAlert,
    fetchWishlistCount,
    moveItemToWishlist,
    addAllItemsToCart,
    addToCartErrors,
    isAddingAllItemsToCart,
    clearCartError,
    clearAllCartErrors,
    fetchWishlistItem,
  };
};
