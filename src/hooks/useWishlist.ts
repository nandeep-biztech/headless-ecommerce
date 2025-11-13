"use client";

import {
  addAllWishlistItemsToCart,
  addToWishlist,
  updateToWishlist,
  moveCartToWishlist,
  removeFromWishlist,
  shareWishlist,
  getWishlist,
} from "@/actions/wishlist";
import { API_ROUTES } from "@/constants/apiRoutes";
import { COOKIE_STORAGE_KEY } from "@/constants/customer";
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
import { useGTMEvents } from "@/hooks/useGTMEvents";
import Cookies from "js-cookie";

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
  const { refetchCartTotal, refetchCartDetails } = useCartDetails();
  const [isAddingAllItemsToCart, setIsAddingAllItemsToCart] = useState(false);
  const [itemsMovingToWishlist, setItemsMovingToWishlist] = useState<number[]>(
    []
  );
  const { trackRemoveFromCartEvent } = useGTMEvents();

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

  const handleRestrictedAction = (): boolean => {
    showAlert(localization.messages.general.restrictedActionError, "error");
    return false;
  };

  const handleWishlistLoginRedirect = (item: unknown): boolean => {
    // Store the wishlist item data for later processing after login
    Cookies.set(COOKIE_STORAGE_KEY.PENDING_WISHLIST_ITEM, JSON.stringify(item));

    // Redirect to login page with redirect parameter to wishlist page and processWishlist flag
    const loginUrl = `${storeURL}${ROUTES.LOGIN}?redirect=${encodeURIComponent(
      `${storeURL}${ROUTES.MYACCOUNT_WISHLIST}`
    )}&processWishlist=true`;
    window.location.href = loginUrl;
    return false;
  };

  const addItemToWishlist = async (
    payload: Omit<WishlistAPI.AddToWishlistRequest, "storeId">,
    fromEditCartPage = false,
    reset?: () => void
  ): Promise<boolean> => {
    clearAlert();

    // Check login status early to avoid unnecessary API calls
    if (!isLoggedIn) {
      return handleWishlistLoginRedirect(payload);
    }

    try {
      const response = await addToWishlist(payload);

      if (!response) {
        reset?.();
        return handleEmptyResponse();
      }

      if (response.status === "success") {
        if (fromEditCartPage) {
          showAlert(
            localization.messages.wishlist.addToWishlistSuccess ??
              response.message,
            "success"
          );
          reset?.(); // Call reset only if defined
        }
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
    >
  ): Promise<WishlistAPI.UpdateWishlistItemResponse | boolean> => {
    clearAlert();

    // Check login status early to avoid unnecessary API calls
    if (!isLoggedIn) {
      return handleRestrictedAction();
    }

    try {
      const response = await updateToWishlist(payload);

      if (!response) {
        return handleRestrictedAction();
      }

      if (response.status === "success") {
        await fetchWishlistCount();
        return response;
      }

      showAlert(
        response.message ??
          localization.messages.wishlist.updateToWishlistError,
        "error"
      );
      return response;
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

      if (!response) return handleRestrictedAction();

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

      if (response?.status === "success") {
        showAlert(
          localization.messages.wishlist.shareWishlistSuccess ??
            response.message,
          "success"
        );
        return true;
      } else {
        showAlert(
          response?.message ??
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

    // Check login status early to avoid unnecessary API calls
    if (!isLoggedIn) {
      return handleWishlistLoginRedirect(item);
    }

    try {
      if (!item || !item.itemId) return false;

      setItemsMovingToWishlist((prev) => {
        return [...prev, item.itemId];
      });

      const response = await moveCartToWishlist({
        itemId: item.itemId,
      });

      if (!response) {
        setItemsMovingToWishlist((prev) => {
          return [...prev.filter((id) => id !== item.itemId)];
        });
        return handleEmptyResponse();
      }

      if (response?.status === "success") {
        trackRemoveFromCartEvent([item]);
        showAlert(
          localization.messages.cart.moveToWishlistSuccess ?? response.message,
          "success"
        );
        await Promise.all([fetchWishlistCount(), refetchCartTotal()]);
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
    } finally {
      setItemsMovingToWishlist((prev) => {
        return [...prev.filter((id) => id !== item.itemId)];
      });
    }
  };

  const addAllItemsToCart = async (
    payload: CartAPI.AddWishlistToCartRequest
  ) => {
    setIsAddingAllItemsToCart(true);
    try {
      const response = await addAllWishlistItemsToCart(payload);

      if (
        response &&
        (response.data?.success?.length || response?.status === "success")
      ) {
        await Promise.all([fetchWishlistCount(), refetchCartDetails()]);
        return await getWishlist({}).then((wishlistResponse) => {
          if (response?.status === "success")
            showAlert(response?.message ?? "", "success");

          if (response?.status === "failure" && response.data?.success?.length)
            showAlert(response.data?.success[0] ?? "", "success");

          if (response?.status === "failure" && response.data?.errors?.length)
            setCartErrors(response.data.errors, "error");

          setIsAddingAllItemsToCart(false);
          return wishlistResponse;
        });
      }

      if (response?.status === "failure" && response.data?.success?.length)
        showAlert(response.data?.success[0] ?? "", "success");

      if (response?.status === "failure" && response.data?.errors?.length)
        setCartErrors(response.data.errors, "error");
    } catch (error) {
      console.error("Error adding all to cart:", error);
      showAlert(localization.messages.general.unexpectedError, "error");
    } finally {
      setIsAddingAllItemsToCart(false);
    }
  };

  const fetchWishlistItem = (itemId: number) => {
    return new Promise<WishlistAPI.WishlistOptionsResponse["data"] | null>(
      async (resolve, reject) => {
        try {
          const response: WishlistAPI.WishlistOptionsResponse =
            await fetchClient.endpoint(API_ROUTES.GET_WISHLIST_ITEM).get({
              wishlistItemId: itemId,
            });
          if (response?.status === "success") {
            resolve(response.data);
            return;
          }
          resolve(null);
        } catch (error) {
          console.error("Failed to fetch wishlist items:", error);
          reject(error);
        }
      }
    );
  };

  return {
    addItemToWishlist,
    updateItemToWishlist,
    removeItemFromWishlist,
    shareWishlistItems,
    alert,
    clearAlert,
    showAlert,
    fetchWishlistCount,
    moveItemToWishlist,
    addAllItemsToCart,
    addToCartErrors,
    isAddingAllItemsToCart,
    clearCartError,
    clearAllCartErrors,
    fetchWishlistItem,
    itemsMovingToWishlist,
  };
};
