import {
  addAllToCartWishlist,
  addProductToCart,
  applyCoupon,
  cartItemUpdate,
  clearCart,
  createCustomerCart,
  getCartItem,
  getCartTotal,
  getSavedCart,
  removeCartItem,
  removeCoupon,
  updateCartQuantity,
} from "@/actions/cart";
import { API_ROUTES } from "@/constants/apiRoutes";
import { LOCAL_STORAGE_KEY } from "@/constants/customer";
import { ROUTES } from "@/constants/route";
import { CartDetailsType, useCartDetails } from "@/contexts/CartContext";
import { useLocalization } from "@/contexts/LocalizationContext";
import { fetchClient } from "@/lib/fetchClient";
import {
  generateRoute,
  getAddressForCart,
  getFilteredAddress,
} from "@/utils/helpers";
import { AccountAPI, ApiResponse, CartAPI } from "headless-api-wrapper-types";
import { useAlert, useMultipleAlerts } from "headless-ui-components/Utilities/Alert";
import { usePathname } from "next/navigation";
import { useRouter } from "nextjs-toploader/app";
import { useCallback, useState } from "react";

export const emptyAddress: AccountAPI.Address = {
  addressId: "",
  firstName: "",
  lastName: "",
  postcode: "",
  countryId: "",
  region: "",
  street: [],
  company: "",
  city: "",
  telephone: "",
  regionId: "",
  isDefaultBilling: false,
  isDefaultShipping: false,
};

export const useCart = () => {
  const pathname = usePathname();
  const isCheckoutPage = pathname.includes(ROUTES.CHECKOUT);
  const isCartPage = pathname.includes(ROUTES.CART);
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);
  const [isQuantityUpdating, setIsQuantityUpdating] = useState(false);
  const [isItemRemoving, setIsItemRemoving] = useState(false);
  const [isClearCartLoading, setIsClearCartLoading] = useState(false);
  const [isAddToCartLoading, setIsAddToCartLoading] = useState(false);
  const [isFetchingCartSummary, setIsFetchingCartSummary] = useState(false);
  const [isFetchingCartItem, setIsFetchingCartItem] = useState(true);
  const [isFetchingShippingRates, setIsFetchingShippingRates] = useState(false);
  const [isAddingAllItemsToCart, setIsAddingAllItemsToCart] = useState(false);
  const {
    showAlerts: setAddAllToCartErrors,
    alerts: addAllToCartErrors,
    clearAlert: clearAddAllToCartError,
    clearAllAlerts: clearAllAddAllToCartErrors,
  } = useMultipleAlerts();
  const { alert, showAlert, clearAlert } = useAlert();
  const { refetchCartDetails, refetchCartTotal, isProceedToCheckout } =
    useCartDetails();
  const { storeURL, localization } = useLocalization();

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
  const [itemsBeingUpdated, setItemsBeingUpdated] = useState<number[]>([]);
  const [shippingAddress, setShippingAddress] =
    useState<AccountAPI.Address>(emptyAddress);

  const [billingAddress, setBillingAddress] =
    useState<AccountAPI.Address>(emptyAddress);

  const [shippingMethod, setShippingMethod] = useState<CartAPI.ShippingMethod>({
    shippingCarrierCode: "",
    shippingMethodCode: "",
  });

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

  const removeCartId = (reload: boolean = true) => {
    localStorage.removeItem(LOCAL_STORAGE_KEY.CART_ID);
    if (reload) window.location.reload();
  };

  const isCartExpired = <T>(response: ApiResponse<T>): boolean => {
    const cartId = localStorage.getItem(LOCAL_STORAGE_KEY.CART_ID);
    if (!cartId) return true;

    return (
      response.status === "failure" && response.message === "cart_id_not_found"
    );
  };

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
      if (isCartExpired(response)) {
        await createCart();
        fetchCartDetails();
      }
    } catch (error) {
      console.error("Error fetching cart details:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleQuantityChange = (item: CartAPI.Item, qty: number) => {
    const cartId = localStorage.getItem(LOCAL_STORAGE_KEY.CART_ID);
    if (!cartId || isProceedToCheckout) return;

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
    if (isProceedToCheckout) return;
    setIsQuantityUpdating(true);
    try {
      if (itemQuantities === null) return;
      setItemsBeingUpdated(itemQuantities.cartItem.map((item) => item.itemId));
      const response = await updateCartQuantity(itemQuantities);
      if (response?.status === "success") {
        if (!isCartPage && !isCheckoutPage) {
          await refetchCartDetails();
        }
        refetchCartTotal();

        showAlert(
          response.message || localization.messages.cart.updateQuantitySuccess,
          "success"
        );
      } else if (isCartExpired(response)) {
        showAlert(localization.messages.cart.updateQuantityError, "error");
        removeCartId();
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
  }, [itemQuantities, isCartPage, isCheckoutPage]);

  const clearCustomerCart = async () => {
    clearAlert();
    const cartId = localStorage.getItem(LOCAL_STORAGE_KEY.CART_ID);
    if (!cartId || isProceedToCheckout) return;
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
        createCart();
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

    const cartId = localStorage.getItem(LOCAL_STORAGE_KEY.CART_ID);
    if (!cartId || isProceedToCheckout) return;
    setIsItemRemoving(true);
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
        if (!isCartPage && !isCheckoutPage) {
          await refetchCartDetails();
        }
        await refetchCartTotal();
      } else if (isCartExpired(response)) {
        showAlert(localization.messages.cart.removeItemError, "error");
        removeCartId();
      } else {
        await refetchCartDetails();
        showAlert(
          response?.message || localization.messages.cart.removeItemError,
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

  const fetchShippingRates = useCallback(async () => {
    const cartId = localStorage.getItem(LOCAL_STORAGE_KEY.CART_ID);
    if (!cartId || !shippingAddress || !shippingAddress.countryId) return;
    setIsFetchingShippingRates(true);

    const payload: Omit<CartAPI.ShippingMethodsRequest, "storeId"> = {
      address: getFilteredAddress(shippingAddress),
      cartId: cartId,
    };

    try {
      const response: CartAPI.ShippingMethodsResponse = await fetchClient
        .endpoint(API_ROUTES.GET_SHIPPING_METHODS)
        .post(payload);
      if (response?.status === "success") {
        setShippingRates(response.data?.shippingRates ?? []);
      } else if (isCartExpired(response)) {
        removeCartId();
      }
    } catch (error) {
      console.error("Failed to fetch shipping rates:", error);
      throw error;
    } finally {
      setIsFetchingShippingRates(false);
    }
  }, [shippingAddress]);

  const handleCoupon = async (
    data: CartAPI.ApplyCouponRequest | CartAPI.RemoveCouponRequest,
    reset: () => void,
    isCouponApplied: boolean
  ) => {
    try {
      const cartId = localStorage.getItem(LOCAL_STORAGE_KEY.CART_ID);
      if (!cartId || isProceedToCheckout) return;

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
        await refetchCartTotal();
      } else if (isCartExpired(response)) {
        showAlert(localization.general.error, "error");
        removeCartId();
      } else {
        reset();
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

  const setShippingAddressState = (address: Partial<AccountAPI.Address>) => {
    setShippingAddress((prev) => ({
      ...prev,
      ...address,
    }));
  };

  const setBillingAddressState = (address: Partial<AccountAPI.Address>) => {
    setBillingAddress((prev) => ({
      ...prev,
      ...address,
    }));
  };

  const setShippingMethodState = (method: Partial<CartAPI.ShippingMethod>) => {
    setShippingMethod((prev) => ({
      ...prev,
      ...method,
    }));
  };

  const fetchCartTotal = useCallback(async () => {
    const cartId = localStorage.getItem(LOCAL_STORAGE_KEY.CART_ID);
    if (!cartId) return;
    setIsFetchingCartSummary(true);
    try {
      const payload: Omit<CartAPI.CartTotalRequest, "storeId"> = {
        ...(shippingAddress.countryId
          ? {
              shippingAddress: isCheckoutPage
                ? getFilteredAddress(shippingAddress)
                : getAddressForCart(shippingAddress),
            }
          : {}),
        ...(billingAddress.countryId
          ? {
              billingAddress: isCheckoutPage
                ? getFilteredAddress(billingAddress)
                : getAddressForCart(billingAddress),
            }
          : {}),
        ...(shippingMethod.shippingMethodCode !== "" &&
        shippingMethod.shippingCarrierCode !== ""
          ? {
              shippingCarrierCode: shippingMethod.shippingCarrierCode,
              shippingMethodCode: shippingMethod.shippingMethodCode,
            }
          : {}),
        cartId: cartId,
      };
      const response = await getCartTotal(payload);
      if (response?.status === "success") {
        setCartDetails((prevState) => ({
          ...prevState,
          orderSummary: response.data?.orderSummary ?? null,
        }));
      } else if (isCartExpired(response)) {
        removeCartId();
      } else if (response?.status === "failure") {
        setCartDetails((prevState) => ({
          ...prevState,
          orderSummary: null,
        }));
      }
    } catch (error) {
      console.error("Failed to fetch cart total:", error);
      throw error;
    } finally {
      setIsFetchingCartSummary(false);
    }
  }, [shippingAddress, billingAddress, shippingMethod]);

  const addToCart = (
    data: Omit<CartAPI.AddToCartRequest, "storeId" | "cartId">,
    reset: () => void
  ) => {
    return handleAddToCart(data, reset);
  };

  const handleAddToCart = async (
    data: Omit<CartAPI.AddToCartRequest, "storeId" | "cartId">,
    reset?: () => void,
    productUrlKey?: string
  ): Promise<boolean> => {
    clearAlert();

    const cartId = localStorage.getItem(LOCAL_STORAGE_KEY.CART_ID);
    if (!cartId || isProceedToCheckout) return false;

    setIsAddToCartLoading(true);

    try {
      const response = await addProductToCart({ ...data, cartId });

      if (response?.status === "success") {
        await refetchCartDetails();
        showAlert(
          response.message || localization.messages.cart.addToCartSuccess,
          "success"
        );

        if (reset) reset();
        return true;
      }

      if (isCartExpired(response)) {
        await createCart();
        return await handleAddToCart(data, reset, productUrlKey);
      }

      if (productUrlKey) {
        const url = `${storeURL}${generateRoute(
          ROUTES.CATEGORY_PRODUCT_CMS_PAGE,
          { urlKey: productUrlKey }
        )}`;
        const separator = url.includes("?") ? "&" : "?";
        const message = encodeURIComponent(
          response?.message || localization.cart.addToCartError
        );

        router.push(
          `${url}${separator}alert_type=error&alert_message=${message}`
        );
        return false;
      } else {
        showAlert(
          response?.message || localization.cart.addToCartError,
          "error"
        );
      }
    } catch (error) {
      console.error("Error adding product to cart:", error);
      showAlert(localization.cart.addToCartError, "error");
    } finally {
      setIsAddToCartLoading(false);
    }

    return false;
  };

  const addAllToCartSharedWishlist = async (
    code: string
  ): Promise<boolean> => {
    const cartId = localStorage.getItem(LOCAL_STORAGE_KEY.CART_ID);
    if (!cartId || isProceedToCheckout) return false;
    const payload = {
      code: code,
      cartId: cartId
    };
    try {
      setIsAddingAllItemsToCart(true);
      const response = await addAllToCartWishlist(payload);
      console.log(response, "response GD");

      if (response?.status === "success" && response.data) {
        await refetchCartDetails();
        setAddAllToCartErrors(
          response.data.success,
          "success"
        );
        setAddAllToCartErrors(
          response.data.errors,
          "error"
        );
        setIsAddingAllItemsToCart(false);
        return true;
      }
    } catch (error) {
      console.error("Error add all shared wishlist product to cart:", error);
      showAlert(localization.cart.addToCartError, "error");
    } finally {
      setIsAddToCartLoading(false);
    }
    return false;
  }

  const addToCartFromCard = (
    data: Omit<CartAPI.AddToCartRequest, "storeId" | "cartId">,
    productUrlKey: string
  ): Promise<boolean> => {
    return handleAddToCart(data, () => {}, productUrlKey);
  };

  const fetchCartItem = async (itemId: string) => {
    const cartId = localStorage.getItem(LOCAL_STORAGE_KEY.CART_ID);
    if (!cartId) return null;
    let parsedCartItemId = parseInt(itemId, 10);

    if (isNaN(parsedCartItemId) || parsedCartItemId <= 0) {
      parsedCartItemId = 0;
    }
    try {
      const response = await getCartItem({
        cartId: cartId,
        itemId: parsedCartItemId,
      });
      if (response?.status === "success" && response?.data?.qty) {
        return response.data;
      } else if (isCartExpired(response)) {
        localStorage.removeItem(LOCAL_STORAGE_KEY.CART_ID);
        window.location.href = `${storeURL}${ROUTES.CART}`;
      }
      router.push(
        `${storeURL}${
          ROUTES.CART
        }?alert_type=error&alert_message=${encodeURIComponent(
          localization.messages.cart.cartItemNotFound
        )}`
      );
    } catch (error) {
      console.error("Failed to fetch cart items:", error);
      throw error;
    } finally {
      setIsFetchingCartItem(false);
    }
  };

  const updateCartItem = async (
    data: Omit<CartAPI.CartItemUpdateRequest, "storeId" | "cartId">,
    reset: () => void
  ) => {
    clearAlert();

    const cartId = localStorage.getItem(LOCAL_STORAGE_KEY.CART_ID);
    if (!cartId || isProceedToCheckout) return;
    setIsAddToCartLoading(true);
    const payload = {
      ...data,
      cartId: cartId,
    };

    try {
      const response = await cartItemUpdate(payload);
      if (response?.status === "success") {
        router.push(
          `${storeURL}${
            ROUTES.CART
          }?alert_type=success&alert_message=${encodeURIComponent(
            response.message || localization.messages.cart.updateCartItemSuccess
          )}`
        );
        reset();
        await refetchCartDetails();
      } else if (isCartExpired(response)) {
        localStorage.removeItem(LOCAL_STORAGE_KEY.CART_ID);
        window.location.href = `${storeURL}${ROUTES.CART}`;
      } else {
        showAlert(
          response?.message || localization.cart.updateCartItemError,
          "error"
        );
      }
    } catch (error) {
      console.error("Failed to update cart items:", error);
    } finally {
      setIsAddToCartLoading(false);
    }
  };

  const getSavedCartDetails = async () => {
    const cartId = localStorage.getItem(LOCAL_STORAGE_KEY.CART_ID);
    if (!cartId) return;

    const response: CartAPI.RefreshCheckoutPageResponse = await getSavedCart({
      cartId: cartId,
    });

    if (response?.status === "success") {
      if (response.data?.shippingAddress) {
        const shippingRegionId =
          response.data.shippingAddress.regionId?.toString() || "0";

        setShippingAddress({
          ...response.data.shippingAddress,
          addressId: response.data.shippingAddress.addressId?.toString() || "",
          regionId: shippingRegionId === "0" ? "" : shippingRegionId,
          regionCode: response.data.shippingAddress.regionCode || "",
          company: response.data.shippingAddress.company || "",
          telephone: response.data.shippingAddress.telephone || "",
          isDefaultBilling: false,
          isDefaultShipping: false,
        });
      }
      if (response.data?.billingAddress) {
        const billingRegionId =
          response.data.billingAddress.regionId?.toString();
        setBillingAddress({
          ...response.data.billingAddress,
          addressId: response.data.billingAddress.addressId?.toString() || "",
          regionId: billingRegionId === "0" ? "" : billingRegionId,
          company: response.data.billingAddress.company || "",
          telephone: response.data.billingAddress.telephone || "",
          isDefaultBilling: false,
          isDefaultShipping: false,
        });
      }
      setShippingMethod({
        shippingCarrierCode: response.data?.carrierCode || "",
        shippingMethodCode: response.data?.methodCode || "",
      });
    } else if (isCartExpired(response)) {
      removeCartId();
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
    isItemRemoving,
    itemsBeingUpdated,
    addToCart,
    isAddToCartLoading,
    isFetchingCartSummary,
    shippingAddress,
    billingAddress,
    shippingMethod,
    setShippingAddressState,
    setBillingAddressState,
    setShippingMethodState,
    fetchCartItem,
    isFetchingCartItem,
    setIsFetchingCartItem,
    updateCartItem,
    getSavedCartDetails,
    isFetchingShippingRates,
    addToCartFromCard,
    addAllToCartSharedWishlist,
    addAllToCartErrors,
    clearAllAddAllToCartErrors,
    clearAddAllToCartError,
    isAddingAllItemsToCart,
  };
};
