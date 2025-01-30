"use client";

import { addToWishlist, removeFromWishlist } from "@/actions/wishlist";
import { useWishlistContext } from "@/contexts/WishlistContext";
import { WishlistAPI } from "headless-api-wrapper-types";
import { useAlert } from "headless-ui-components";
import { useCallback } from "react";

export const useWishlist = () => {
  const { showAlert, clearAlert, alert } = useAlert();
  const { updateItems, removeItems } = useWishlistContext();

  const addItemToWishlist = useCallback(
    async (
      payload: Omit<WishlistAPI.AddToWishlistRequest, "storeId">
    ): Promise<boolean> => {
      clearAlert();
      try {
        const response = await addToWishlist(payload);

        if (response?.status === "success") {
          updateItems([payload.sku]);
          showAlert(response.message ?? "", "success");
          return true;
        } else {
          showAlert(response.message ?? "", "error");
          return false;
        }
      } catch (error) {
        console.error("Error adding product to wishlist:", error);
        showAlert(
          "An error occurred while adding the product to your wishlist.",
          "error"
        );
        return false;
      }
    },
    [clearAlert, showAlert, updateItems]
  );

  const removeItemFromWishlist = useCallback(
    async (
      payload: Omit<WishlistAPI.DeleteWishlistItemRequest, "storeId">
    ): Promise<boolean> => {
      clearAlert();
      try {
        const response = await removeFromWishlist(payload);

        if (response?.status === "success") {
          removeItems(payload.sku);
          showAlert(response.message ?? "", "success");
          return true;
        } else {
          showAlert(response.message ?? "", "error");
          return false;
        }
      } catch (error) {
        console.error("Error removing product from wishlist:", error);
        showAlert(
          "An error occurred while removing the product from your wishlist.",
          "error"
        );
        return false;
      }
    },
    [clearAlert, showAlert, removeItems]
  );

  return {
    addItemToWishlist,
    removeItemFromWishlist,
    alert,
    clearAlert,
  };
};
