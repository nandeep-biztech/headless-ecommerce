"use client";

import { addToWishlist, removeFromWishlist } from "@/actions/wishlist";
import { useCustomerInfo } from "@/contexts/CustomerContext";
import { LocalizationContext } from "@/contexts/LocalizationContext";
import { useWishlistContext } from "@/contexts/WishlistContext";
import { WishlistAPI } from "headless-api-wrapper-types";
import { useAlert } from "headless-ui-components/Utilities/Alert";
import { useContext } from "react";

export const useWishlist = () => {
  const { localization } = useContext(LocalizationContext);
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
        showAlert(localization.messages.wishlist.notLoggedIn, "info");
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

  return {
    addItemToWishlist,
    removeItemFromWishlist,
    alert,
    clearAlert,
  };
};
