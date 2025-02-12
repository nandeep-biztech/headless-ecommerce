"use client";

import {
  addToWishlist,
  removeFromWishlist,
  shareWishlist,
} from "@/actions/wishlist";
import { ROUTES } from "@/constants/route";
import { useCustomerInfo } from "@/contexts/CustomerContext";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useWishlistContext } from "@/contexts/WishlistContext";
import { WishlistAPI } from "headless-api-wrapper-types";
import { useAlert } from "headless-ui-components/Utilities/Alert";

export const useWishlist = () => {
  const { localization, storeURL } = useLocalization();
  const { showAlert, clearAlert, alert } = useAlert();
  const { updateItems, removeItems } = useWishlistContext();
  const { isLoggedIn } = useCustomerInfo();

  const addItemToWishlist = async (
    payload: Omit<WishlistAPI.AddToWishlistRequest, "storeId">,
    isFromDetail: boolean = false
  ): Promise<boolean> => {
    clearAlert();
    try {
      if (!isLoggedIn) {
        showAlert(
          localization.messages.wishlist.notLoggedIn,
          "info",
          `${storeURL}${ROUTES.LOGIN}`,
          localization.messages.wishlist.loginNow,
          localization.messages.wishlist.toContinue
        );
        return false;
      }
      const response = await addToWishlist(payload);

      if (response?.status === "success") {
        if (isFromDetail)
          showAlert(
            localization.messages.wishlist.addToWishlistSuccess ??
              response.message,
            "success"
          );
        updateItems([payload.sku]);
        return true;
      } else {
        showAlert(
          localization.messages.wishlist.addToWishlistError ?? response.message,
          "error"
        );
        return false;
      }
    } catch (error) {
      console.error("Error adding product to wishlist:", error);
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

      if (response?.status === "success") {
        removeItems(payload.sku);
        return true;
      } else {
        showAlert(
          localization.messages.wishlist.removeFromWishlistError ??
            response.message,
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
    payload: WishlistAPI.ShareWishlistRequest,
  ): Promise<boolean> => {
    clearAlert();
    try {
      const response = await shareWishlist(payload);

      if (response?.status === "success") {
        showAlert(
          localization.messages.wishlist.shareWishlistSuccess ??
            response.message,
          "success"
        );
        return true;
      } else {
        showAlert(
          localization.messages.wishlist.shareWishlistFailure ??
            response.message,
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

  return {
    addItemToWishlist,
    removeItemFromWishlist,
    shareWishlistItems,
    alert,
    clearAlert,
  };
};
