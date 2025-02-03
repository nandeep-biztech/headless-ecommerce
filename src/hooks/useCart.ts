import {
  clearCart,
  createCustomerCart,
  removeCartItem,
  updateCartQuantity,
} from "@/actions/cart";
import { API_ROUTES } from "@/constants/apiRoutes";
import { LOCAL_STORAGE_KEY } from "@/constants/customer";
import { useCartDetails } from "@/contexts/CartContext";
import { useLocalization } from "@/contexts/LocalizationContext";
import { fetchClient } from "@/lib/fetchClient";
import { CartAPI } from "headless-api-wrapper-types";
import { CartShippingFormData, useAlert } from "headless-ui-components";
import { useCallback, useState } from "react";

export const useCart = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isQuantityUpdating, setIsQuantityUpdating] = useState(false);
  const [isClearCartLoading, setIsClearCartLoading] = useState(false);
  const { alert, showAlert, clearAlert } = useAlert();
  const { localization } = useLocalization();
  const { refetchCartDetails } = useCartDetails();
  const [cartDetails, setCartDetails] = useState<CartAPI.CartItemResult>({
    items: [],
  });
  const [itemQuantities, setItemQuantities] = useState<Omit<
    CartAPI.UpdateCartRequest,
    "storeId"
  > | null>(null);
  const [shippingRates, setShippingRates] = useState<
    CartAPI.ShippingRate[] | []
  >([]);
  const createCart = useCallback(async () => {
    try {
      const cartId = localStorage.getItem(LOCAL_STORAGE_KEY.CART_ID);
      const response = await createCustomerCart();
      if (response && (cartId === null || cartId !== response.cartId)) {
        localStorage.setItem(LOCAL_STORAGE_KEY.CART_ID, response.cartId);
      }
    } catch (error) {
      console.error("Error creating cart:", error);
    }
  }, []);

  const fetchCartDetails = useCallback(async () => {
    setIsLoading(true);
    try {
      const cartId = localStorage.getItem(LOCAL_STORAGE_KEY.CART_ID);
      if (cartId === null) return;
      const response: CartAPI.CartItemResponse = await fetchClient
        .endpoint(API_ROUTES.GET_CART)
        .get({ cartId: cartId });
      if (response) setCartDetails({ items: response?.data?.items || [] });
    } catch (error) {
      console.error("Error creating cart:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleQuantityChange = (item: CartAPI.Item, qty: number) => {
    const cartId = localStorage.getItem(LOCAL_STORAGE_KEY.CART_ID);
    if (!cartId) return;

    setItemQuantities((prev) => {
      const newItem = {
        itemId: item.itemId,
        qty,
        quoteId: item.quoteId,
      };
      if (prev === null) {
        return {
          cartId: cartId,
          cartItem: [newItem],
        };
      }

      const existingIndex = prev.cartItem.findIndex(
        (prevItem) => prevItem.itemId === item.itemId
      );

      if (existingIndex !== -1) {
        const updatedCartItems = [...prev.cartItem];
        updatedCartItems[existingIndex].qty = qty;
        return { cartId, cartItem: updatedCartItems };
      }

      return {
        cartId: cartId,
        cartItem: [...prev.cartItem, newItem],
      };
    });
  };

  const updateQuantity = async () => {
    clearAlert();
    setIsQuantityUpdating(true);
    try {
      if (itemQuantities === null) return;
      const response = await updateCartQuantity(itemQuantities);
      if (response?.status === "success") {
        showAlert(
          response.message || localization.messages.cart.updateQuantitySuccess,
          "success"
        );
        setItemQuantities(null);
        await refetchCartDetails();
      } else {
        showAlert(
          response?.message || localization.cart.updateQuantityError,
          "error"
        );
      }
    } catch (error) {
      console.error("Error updating cart:", error);
    } finally {
      setIsQuantityUpdating(false);
    }
  };

  const clearCustomerCart = async () => {
    clearAlert();
    const cartId = localStorage.getItem(LOCAL_STORAGE_KEY.CART_ID);
    if (!cartId) return;
    setIsClearCartLoading(true);
    try {
      const response = await clearCart({
        cartId: cartId,
      });
      if (response?.status === "success") {
        showAlert(
          response.message ||
            localization.messages.cart.clearCustomerCartSuccess,
          "success"
        );
        await refetchCartDetails();
      } else {
        showAlert(
          response?.message || localization.cart.clearCustomerCartError,
          "error"
        );
      }
    } catch (error) {
      console.error("Error clearing cart:", error);
    } finally {
      setIsClearCartLoading(false);
    }
  };

  const removeItemFromCart = async (itemId: number) => {
    clearAlert();
    const cartId = localStorage.getItem(LOCAL_STORAGE_KEY.CART_ID);
    if (!cartId) return;
    try {
      const response = await removeCartItem({
        cartId: cartId,
        itemId: itemId,
      });
      if (response?.status === "success") {
        showAlert(
          response.message || localization.messages.cart.removeItemSuccess,
          "success"
        );
        await refetchCartDetails();
      } else {
        showAlert(
          response?.message || localization.cart.removeItemError,
          "error"
        );
      }
    } catch (error) {
      console.error("Error removing item from cart:", error);
    }
  };

  const fetchShippingRates = async (data: CartShippingFormData) => {
    const cartId = localStorage.getItem(LOCAL_STORAGE_KEY.CART_ID);
    if (!cartId || !data || !data.countryId) return;

    const payload: Omit<CartAPI.ShippingMethodsRequest, "storeId"> = {
      address: {
        postcode: data.postcode,
        countryId: data.countryId,
        region: data.region,
        ...(data.regionId && { regionId: parseInt(data.regionId) }),
      },
      cartId: cartId,
    };

    try {
      const response: CartAPI.ShippingMethodsResponse = await fetchClient
        .endpoint(API_ROUTES.GET_SHIPPING_METHODS)
        .post(payload);

      if (response?.status === "success") {
        setShippingRates(response.data?.shippingRates ?? []);
      }
    } catch (error) {
      console.error("Failed to fetch shipping rates:", error);
      throw error;
    }
  };

  return {
    createCart,
    fetchCartDetails,
    fetchShippingRates,
    shippingRates,
    cartDetails,
    isLoading,
    handleQuantityChange,
    itemQuantities,
    updateQuantity,
    isQuantityUpdating,
    alert,
    clearAlert,
    clearCustomerCart,
    isClearCartLoading,
    removeItemFromCart,
  };
};
