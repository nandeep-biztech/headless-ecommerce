import {
  addProductToCart,
  applyCoupon,
  clearCart,
  createCustomerCart,
  getCartTotal,
  removeCartItem,
  removeCoupon,
  updateCartQuantity,
} from "@/actions/cart";
import { API_ROUTES } from "@/constants/apiRoutes";
import { moveCartToWishlist } from "@/actions/wishlist";
import { LOCAL_STORAGE_KEY } from "@/constants/customer";
import { CartDetailsType, useCartDetails } from "@/contexts/CartContext";
import { useLocalization } from "@/contexts/LocalizationContext";
import { fetchClient } from "@/lib/fetchClient";
import { CartAPI } from "headless-api-wrapper-types";
import { useAlert } from "headless-ui-components/Utilities/Alert";
import { CartShippingFormData } from "headless-ui-components/Cart";
import { useCallback, useState } from "react";
import { useWishlist } from "@/hooks/useWishlist";

export const useCart = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isQuantityUpdating, setIsQuantityUpdating] = useState(false);
  const [isItemRemoving, setIsItemRemoving] = useState(false);
  const [isClearCartLoading, setIsClearCartLoading] = useState(false);
  const [isAddToCartLoading, setIsAddToCartLoading] = useState(false);
  const { alert, showAlert, clearAlert } = useAlert();
  const { localization } = useLocalization();
  const { refetchCartDetails } = useCartDetails();
  const [cartDetails, setCartDetails] = useState<CartDetailsType>({
    cartCount: 0,
    subtotal: "$0.00",
    subtotalInclTax: "$0.00",
    items: [],
    orderSummary: null,
  });
  const [itemQuantities, setItemQuantities] = useState<Omit<
    CartAPI.UpdateCartRequest,
    "storeId"
  > | null>(null);
  const [shippingRates, setShippingRates] = useState<
    CartAPI.ShippingRate[] | []
  >([]);
  const { fetchWishlistCount } = useWishlist();
  const [itemsBeingUpdated, setItemsBeingUpdated] = useState<number[]>([]);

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
      if (response?.status == "success") {
        setCartDetails((prevState) => ({
          ...prevState,
          items: response?.data?.items || [],
          cartCount: response?.data?.cartCount || 0,
          subtotal: response?.data?.subtotal || "$0.00",
          subtotalInclTax: response?.data?.subtotalInclTax || "$0.00",
        }));
      }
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

  const updateQuantity = useCallback(async () => {
    clearAlert();
    setIsQuantityUpdating(true);
    try {
      if (itemQuantities === null) return;
      setItemsBeingUpdated(itemQuantities.cartItem.map((item) => item.itemId));
      const response = await updateCartQuantity(itemQuantities);
      if (response?.status === "success") {
        await refetchCartDetails();
        showAlert(
          response.message || localization.messages.cart.updateQuantitySuccess,
          "success"
        );
      } else {
        await refetchCartDetails();
        showAlert(
          response?.message || localization.cart.updateQuantityError,
          "error"
        );
      }
    } catch (error) {
      console.error("Error updating cart:", error);
    } finally {
      setItemQuantities(null);
      setIsQuantityUpdating(false);
      setItemsBeingUpdated([]);
    }
  }, [itemQuantities]);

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
        await refetchCartDetails();
        showAlert(
          response.message ||
            localization.messages.cart.clearCustomerCartSuccess,
          "success"
        );
      } else {
        await refetchCartDetails();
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
    setIsItemRemoving(true);
    const cartId = localStorage.getItem(LOCAL_STORAGE_KEY.CART_ID);
    if (!cartId) return;
    setItemsBeingUpdated((prev) => [...prev, itemId]);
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
        await refetchCartDetails();
        showAlert(
          response?.message || localization.cart.removeItemError,
          "error"
        );
      }
    } catch (error) {
      console.error("Error removing item from cart:", error);
    } finally {
      setItemQuantities(null);
      setIsItemRemoving(false);
      setItemsBeingUpdated([]);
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

  const handleCoupon = async (
    data: CartAPI.ApplyCouponRequest | CartAPI.RemoveCouponRequest,
    reset: () => void,
    isCouponApplied: boolean
  ) => {
    try {
      const cartId = localStorage.getItem(LOCAL_STORAGE_KEY.CART_ID);
      if (!cartId) return;

      const response = isCouponApplied
        ? await removeCoupon({ ...data, cartId })
        : await applyCoupon({ ...data, cartId });

      if (response?.status === "success") {
        reset();
        showAlert(
          response.message ||
            (isCouponApplied
              ? localization.messages.cart.removeCouponSuccess
              : localization.messages.cart.couponSuccess),
          "success"
        );
      } else {
        showAlert(
          response?.message ||
            (isCouponApplied
              ? localization.messages.cart.removeCouponError
              : localization.messages.cart.couponError),
          "error"
        );
      }
    } catch (error) {
      console.error(
        `Failed to ${isCouponApplied ? "remove" : "apply"} coupon:`,
        error
      );
      throw error;
    }
  };

  const fetchCartTotal = useCallback(async (data: CartShippingFormData) => {
    const cartId = localStorage.getItem(LOCAL_STORAGE_KEY.CART_ID);
    if (!cartId || !data || !data.countryId || !data.shippingMethod) return;
    try {
      const payload: Omit<CartAPI.CartTotalRequest, "storeId"> = {
        shippingAddress: {
          postcode: data.postcode,
          countryId: data.countryId,
          region: data.region,
          regionCode: "",
          street: [""],
          city: "",
          regionId: data.regionId ? parseInt(data.regionId) : 0,
        },
        billingAddress: {
          postcode: data.postcode,
          countryId: data.countryId,
          region: data.region,
          regionCode: "",
          street: [""],
          city: "",
          regionId: data.regionId ? parseInt(data.regionId) : 0,
        },
        shippingCarrierCode: data.shippingMethod,
        shippingMethodCode: data.shippingMethod,
        cartId: cartId,
      };
      const response = await getCartTotal(payload);
      if (response?.status === "success") {
        setCartDetails((prevState) => ({
          ...prevState,
          orderSummary: response.data?.orderSummary ?? null,
        }));
      }
    } catch (error) {
      console.error("Failed to fetch cart total:", error);
      throw error;
    }
  }, []);

  const moveItemToWishlist = async (item: CartAPI.Item) => {
    clearAlert();
    const cartId = localStorage.getItem(LOCAL_STORAGE_KEY.CART_ID);
    if (!cartId) return;

    try {
      const response = await moveCartToWishlist({
        cartId,
        itemId: item.itemId,
      });

      if (response?.status === "success") {
        showAlert(
          localization.messages.cart.moveToWishlistSuccess ?? response.message,
          "success"
        );
        await Promise.all([fetchWishlistCount(), refetchCartDetails()]);
      } else {
        showAlert(localization.messages.cart.moveToWishlistError, "error");
      }
    } catch (error) {
      console.error("Error moving product to wishlist:", error);
      showAlert(localization.messages.general.unexpectedError, "error");
    }
  };

  const addToCart = async (data: Omit<CartAPI.AddToCartRequest, "storeId" | "cartId">) => {
    clearAlert();
    setIsAddToCartLoading(true);
    const cartId = localStorage.getItem(LOCAL_STORAGE_KEY.CART_ID);
    if (!cartId) return;
    const payload = {
      ...data,
      cartId: cartId,
    };
    
    try {
      const response = await addProductToCart(payload);
      if (response?.status === "success") {
        await refetchCartDetails();
        showAlert(
          response.message || localization.messages.cart.addToCartSuccess,
          "success"
        );
      } else {
        await refetchCartDetails();
        showAlert(
          response?.message || localization.cart.addToCartError,
          "error"
        );
      }
    } catch (error) {
      console.error("Error adding product to cart:", error);
    } finally {
      setIsAddToCartLoading(false);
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
    fetchCartTotal,
    handleCoupon,
    moveItemToWishlist,
    isItemRemoving,
    itemsBeingUpdated,
    addToCart,
    isAddToCartLoading,
  };
};
