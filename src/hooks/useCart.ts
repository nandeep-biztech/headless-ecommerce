import {
  addAllToCartWishlist,
  addProductToCart,
  applyCoupon,
  cartItemUpdate,
  clearCart,
  getCartTotal,
  getSavedCart,
  removeCartItem,
  removeCoupon,
  updateCartQuantity,
} from "@/actions/cart";
import { API_ROUTES } from "@/constants/apiRoutes";
import { ROUTES } from "@/constants/route";
import { CartDetailsType, useCartDetails } from "@/contexts/CartContext";
import { useLocalization } from "@/contexts/LocalizationContext";
import { fetchClient } from "@/lib/fetchClient";
import {
  generateRoute,
  getAddressForCart,
  getFilteredAddress,
  isCartExpired,
} from "@/utils/helpers";
import {
  AccountAPI,
  CartAPI,
  CartWishListFormData,
  ProductAPI,
  QuoteAPI,
} from "headless-api-wrapper-types";
import {
  useAlert,
  useMultipleAlerts,
} from "headless-ui-components/Utilities/Alert";
import { usePathname } from "next/navigation";
import { useRouter } from "nextjs-toploader/app";
import { useCallback, useState } from "react";
import { useGTMEvents } from "./useGTMEvents";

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
  const [hasItemUpdateError, setHasItemUpdateError] = useState(false);
  const [validateCartQuantity, setValidateCartQuantity] = useState(false);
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
  const { trackAddToCartEvent, trackRemoveFromCartEvent } = useGTMEvents();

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

  const createCart = useCallback(async (forceCreate = false) => {
    try {
       await fetchClient
        .endpoint(API_ROUTES.CREATE_CART)
        .post({ forceCreate });
     
    } catch (error) {
      console.error("Error creating cart:", error);
    }
  }, []);

  const fetchCartDetails = useCallback(async () => {
    setIsLoading(true);
    try {
      const response: CartAPI.CartItemResponse = await fetchClient
        .endpoint(API_ROUTES.GET_CART)
        .get();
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
        await createCart(true);
        await fetchCartDetails();
      }
    } catch (error) {
      console.error("Error fetching cart details:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleQuantityChange = (item: CartAPI.Item, qty: number) => {
    setValidateCartQuantity(false);
    setItemQuantities((prev) => {
      const newItem = {
        itemId: item.itemId,
        qty,
        quoteId: item.quoteId,
      };
      if (prev === null) {
        return {
          cartItem: [newItem],
        };
      }

      const existingIndex = prev.cartItem.findIndex(
        (prevItem) => prevItem.itemId === item.itemId
      );

      if (existingIndex !== -1) {
        const updatedCartItems = [...prev.cartItem];
        updatedCartItems[existingIndex].qty = qty;
        return { cartItem: updatedCartItems };
      }

      return {
        cartItem: [...prev.cartItem, newItem],
      };
    });
  };

  const updateQuantity = useCallback(async () => {
    clearAlert();
    setHasItemUpdateError(false);
    setValidateCartQuantity(false);
    if (isProceedToCheckout) return;
    if (itemQuantities === null) return;
    if (itemQuantities.cartItem.some((item) => item.qty === 0)) {
      setValidateCartQuantity(true);
      return;
    }
    setIsQuantityUpdating(true);
    try {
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
        window.location.reload();
      } else {
        await refetchCartDetails();
        setHasItemUpdateError(true);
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
    setIsClearCartLoading(true);
    try {
      const response = await clearCart();
      if (response?.status === "success") {
        showAlert(
          response.message ||
            localization.messages.cart.clearCustomerCartSuccess,
          "success"
        );
        await createCart(true);
        await refetchCartDetails();
      } else if (isCartExpired(response)) {
        showAlert(localization.messages.cart.clearCustomerCartError, "error");
        window.location.reload();
      } else {
        await refetchCartDetails();
        showAlert(
          response?.message ||
            localization.messages.cart.clearCustomerCartError,
          "error"
        );
      }
    } catch (error) {
      console.error("Error clearing cart:", error);
    } finally {
      setIsClearCartLoading(false);
    }
  };

  const removeItemFromCart = async (
    item: CartAPI.Item,
    fromEditCartPage: boolean = false
  ) => {
    clearAlert();
    setIsItemRemoving(true);
    setItemsBeingUpdated((prev) => [...prev, item.itemId]);
    try {
      const response = await removeCartItem({
        itemId: item.itemId,
      });
      if (response?.status === "success") {
        trackRemoveFromCartEvent([item]);
        if (!fromEditCartPage)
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
        window.location.reload();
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
    if (!shippingAddress || !shippingAddress.countryId) return;
    setIsFetchingShippingRates(true);

    const payload: Omit<CartAPI.ShippingMethodsRequest, "storeId" | "cartId"> =
      {
        address: getFilteredAddress(shippingAddress),
      };

    try {
      const response: CartAPI.ShippingMethodsResponse = await fetchClient
        .endpoint(API_ROUTES.GET_SHIPPING_METHODS)
        .post(payload);
      if (response?.status === "success") {
        setShippingRates(response.data?.shippingRates ?? []);
      } else if (isCartExpired(response)) {
        window.location.reload();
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
      const response = isCouponApplied
        ? await removeCoupon(data)
        : await applyCoupon(data);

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
        window.location.reload();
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
    setIsFetchingCartSummary(true);
    try {
      const payload: Omit<CartAPI.CartTotalRequest, "storeId" | "cartId"> = {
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
      };
      const response = await getCartTotal(payload);
      if (response?.status === "success") {
        setCartDetails((prevState) => ({
          ...prevState,
          orderSummary: response.data?.orderSummary ?? null,
        }));
      } else if (isCartExpired(response)) {
        window.location.reload();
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
    reset: () => void,
    addedFromEditWishlist: boolean = false
  ) => {
    return handleAddToCart(data, reset, "", addedFromEditWishlist);
  };

  const handleAddToCart = async (
    data: Omit<CartAPI.AddToCartRequest, "storeId" | "cartId">,
    reset?: () => void,
    productUrlKey?: string,
    addedFromEditWishlist: boolean = false
  ): Promise<boolean> => {
    clearAlert();
    setIsAddToCartLoading(true);

    try {
      const response = await addProductToCart(data);

      if (response?.status === "success") {
        setIsAddToCartLoading(false);
        trackAddToCartEvent(data.items);
        await refetchCartDetails();
        if (!addedFromEditWishlist) {
          showAlert(
            response.message || localization.messages.cart.addToCartSuccess,
            "success"
          );

          if (reset) reset();
        }
        // Refetch cart details asynchronously without blocking the return
        refetchCartDetails().catch((error) => {
          console.error("[useCart] Error refetching cart details:", error);
        });
        return true;
      }

      if (isCartExpired(response)) {
        await createCart(true);
        return await handleAddToCart(data, reset, productUrlKey);
      }

      if (productUrlKey) {
        const url = `${storeURL}${generateRoute(
          ROUTES.CATEGORY_PRODUCT_CMS_PAGE,
          { urlKey: productUrlKey }
        )}`;
        const separator = url.includes("?") ? "&" : "?";
        const message = encodeURIComponent(
          response?.message || localization.messages.cart.addToCartError
        );

        router.push(
          `${url}${separator}alert_type=error&alert_message=${message}`
        );
        return false;
      } else {
        showAlert(
          response?.message || localization.messages.cart.addToCartError,
          "error"
        );
      }
    } catch (error) {
      console.error("Error adding product to cart:", error);
      showAlert(localization.messages.cart.addToCartError, "error");
    } finally {
      setIsAddToCartLoading(false);
    }

    return false;
  };

  const addAllToCartSharedWishlist = async (code: string): Promise<boolean> => {
    try {
      setIsAddingAllItemsToCart(true);
      const response = await addAllToCartWishlist({ code: code });

      if (response?.status === "success" && response.data) {
        await refetchCartDetails();
        setAddAllToCartErrors(response.data.success, "success");
        setAddAllToCartErrors(response.data.errors, "error");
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
  };

  const addToCartFromCard = (
    data: Omit<CartAPI.AddToCartRequest, "storeId" | "cartId">,
    productUrlKey: string
  ): Promise<boolean> => {
    return handleAddToCart(data, () => {}, productUrlKey);
  };

  const fetchCartItem = (itemId: string) => {
    return new Promise<CartAPI.CartItemEditResponse["data"] | null>(
      async (resolve, reject) => {
        let parsedCartItemId = parseInt(itemId, 10);

        if (isNaN(parsedCartItemId) || parsedCartItemId <= 0) {
          parsedCartItemId = 0;
        }
        try {
          const response: CartAPI.CartItemEditResponse = await fetchClient
            .endpoint(API_ROUTES.GET_CART_ITEM)
            .get({
              cartItemId: parsedCartItemId,
            });
          if (response?.status === "success" && response?.data?.qty) {
            resolve(response.data);
            return;
          } else if (isCartExpired(response)) {
            window.location.href = `${storeURL}${ROUTES.CART}`;
            return;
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
          reject(error);
        } finally {
          setIsFetchingCartItem(false);
        }
      }
    );
  };

  const updateCartItem = async (
    data: Omit<CartAPI.CartItemUpdateRequest, "storeId" | "cartId">
  ): Promise<CartAPI.CartItemUpdateResponse | boolean> => {
    clearAlert();

    setIsAddToCartLoading(true);

    try {
      const response = await cartItemUpdate(data);
      if (response?.status === "success") {
        router.push(
          `${storeURL}${
            ROUTES.CART
          }?alert_type=success&alert_message=${encodeURIComponent(
            response.message || localization.messages.cart.updateCartItemSuccess
          )}`
        );
        await refetchCartDetails();
        setIsAddToCartLoading(false);
        return response;
      } else if (isCartExpired(response)) {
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
      return false;
    }
  };

  const getSavedCartDetails = async () => {
    const response: CartAPI.RefreshCheckoutPageResponse = await getSavedCart();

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
      window.location.reload();
    }
  };

  const prepareCustomOptionPayload = useCallback(
    (
      customOptionFormValues: CartAPI.AddToCartOption[],
      attributeFormValues: CartWishListFormData["attributes"],
      quantity: number,
      customOptions: ProductAPI.ProductOption[],
      applyCustomOptionPrice: (
        customOptionPriceType: string,
        customOptionPrice: number,
        tierPrice: number | null,
        savedTierRulePercentage: number | null
      ) => number,
      getCustomOptionTierPrices: (
        enteredQty: number,
        attributeFormValues: CartWishListFormData["attributes"],
        tierPrices: ProductAPI.CustomOptionTierPrice[],
        basePrice: number,
        basePriceExclTax: number,
        mageworxOptionTypePrice?: Array<{
          storeId: string;
          priceType: string;
          price: number;
        }>
      ) => {
        price: number;
        priceExclTax: number;
        savedPercentage: number | null;
      },
      applicableTierPriceRule: ProductAPI.TierPrice | null
    ) => {
      const optionTypeGroups: Record<
        string,
        "singleSelection" | "multipleSelection"
      > = {
        drop_down: "singleSelection",
        radio: "singleSelection",
        multiple: "multipleSelection",
        checkbox: "multipleSelection",
      };

      return customOptionFormValues.flatMap(
        ({ optionId, optionValue, fileContent, type }) => {
          const option = customOptions?.find(
            (opt) => opt.optionId.toString() === optionId
          );
          if (!option || !optionValue) return [];

          const optionCategory = optionTypeGroups[option.type ?? ""];
          const optionValueMap = new Map(
            option.values?.map((v) => [v.optionTypeId, v])
          );

          if (optionCategory === "singleSelection") {
            const selectedOption = optionValueMap.get(Number(optionValue));
            const tierResult = getCustomOptionTierPrices(
              quantity,
              attributeFormValues,
              selectedOption?.tierPrice ?? [],
              selectedOption?.basePrice ?? 0,
              selectedOption?.basePrice ?? 0,
              selectedOption?.mageworxOptionTypePrice ?? []
            );
            return [
              {
                optionId,
                optionValue,
                price: applyCustomOptionPrice(
                  selectedOption?.priceType ?? "fixed",
                  Number(selectedOption?.price ?? 0),
                  tierResult.price,
                  Number(applicableTierPriceRule?.savePercentage) || null
                ),
              },
            ];
          }

          if (
            optionCategory === "multipleSelection" &&
            Array.isArray(optionValue)
          ) {
            let sumOfAllOptionPrice = 0;
            optionValue.map((value) => {
              const selectedOption = optionValueMap.get(Number(value));
              const tierResult = getCustomOptionTierPrices(
                quantity,
                attributeFormValues,
                selectedOption?.tierPrice ?? [],
                selectedOption?.basePrice ?? 0,
                selectedOption?.basePrice ?? 0,
                selectedOption?.mageworxOptionTypePrice ?? []
              );
              sumOfAllOptionPrice += applyCustomOptionPrice(
                selectedOption?.priceType ?? "fixed",
                Number(selectedOption?.price ?? 0),
                tierResult.price,
                Number(applicableTierPriceRule?.savePercentage) || null
              );
            });

            return {
              optionId,
              optionValue: optionValue,
              price: sumOfAllOptionPrice,
            };
          }

          return [
            {
              optionId,
              optionValue,
              price: option.price ?? 0,
              ...(fileContent ? { fileContent: fileContent } : {}),
              ...(type ? { type: type } : {}),
            },
          ];
        }
      );
    },
    []
  );

  const prepareAddToCartPayload = (
    cartFormData: CartWishListFormData,
    configurableProduct: {
      sku: string;
      id: string;
      associatedProductId: string;
      associatedProductPrice: number;
    },
    matchingVariants: ProductAPI.ConfigurableProductLinks[],
    customOptions: ProductAPI.ProductOption[],
    applyCustomOptionPrice: (
      customOptionPriceType: string,
      customOptionPrice: number,
      tierPrice: number | null,
      savedTierRulePercentage: number | null
    ) => number,
    getCustomOptionTierPrices: (
      enteredQty: number,
      attributeFormValues: CartWishListFormData["attributes"],
      tierPrices: ProductAPI.CustomOptionTierPrice[],
      basePrice: number,
      basePriceExclTax: number,
      mageworxOptionTypePrice?: Array<{
        storeId: string;
        priceType: string;
        price: number;
      }>
    ) => {
      price: number;
      priceExclTax: number;
      savedPercentage: number | null;
    },
    applicableTierPriceRule: ProductAPI.TierPrice | null,
    qtyEnabledAttribute?: string,
    isRFQEnabled?: boolean
  ): Omit<
    CartAPI.AddToCartRequest | QuoteAPI.QuoteItemAddRequest,
    "cartId" | "storeId"
  > => {
    // If qtyEnabledAttribute is not defined, return a simple payload
    if (!qtyEnabledAttribute) {
      return {
        ...(isRFQEnabled && { printingMethod: cartFormData.printingMethod }),
        items: [
          {
            id: configurableProduct.id,
            sku: configurableProduct.sku,
            productId: configurableProduct.associatedProductId,
            qty: cartFormData.qty,
            attributes: cartFormData.attributes,
            price: configurableProduct.associatedProductPrice,
            totalPrice:
              configurableProduct.associatedProductPrice * cartFormData.qty,
          },
        ],
        options: prepareCustomOptionPayload(
          cartFormData.options,
          cartFormData.attributes,
          cartFormData.qty,
          customOptions,
          applyCustomOptionPrice,
          getCustomOptionTierPrices,
          applicableTierPriceRule
        ),
      };
    }

    // Extract quantity-driven attribute and filter remaining attributes
    const qtyDrivenAttr = cartFormData.attributes.find(
      (attr) => attr.optionId === qtyEnabledAttribute
    );
    const cartItemAttrs = cartFormData.attributes.filter(
      (attr) => attr.optionId !== qtyEnabledAttribute
    );

    // Normalize option values into an array
    const optionValues = Array.isArray(qtyDrivenAttr?.optionValue)
      ? qtyDrivenAttr.optionValue
      : qtyDrivenAttr?.optionValue !== undefined
      ? [qtyDrivenAttr.optionValue] // Wrap single value in an array
      : [];

    return {
      options: prepareCustomOptionPayload(
        cartFormData.options,
        cartFormData.attributes,
        cartFormData.qty,
        customOptions,
        applyCustomOptionPrice,
        getCustomOptionTierPrices,
        applicableTierPriceRule
      ),
      ...(isRFQEnabled && { printingMethod: cartFormData.printingMethod }),
      items: optionValues.map((optionValueId) => {
        const productId = qtyDrivenAttr?.productId?.[optionValueId] ?? 0;
        const qty = qtyDrivenAttr?.qty?.[+optionValueId] ?? cartFormData.qty;

        // Retrieve matching variant safely
        const variant = matchingVariants?.[productId];
        const price =
          variant?.discountedPrice === 0
            ? variant?.basePrice
            : variant?.discountedPrice;
        const totalPrice = price ? price * cartFormData.qty : undefined;

        return {
          id: configurableProduct.id,
          sku: configurableProduct.sku,
          productId: productId.toString(),
          qty,
          ...(productId && variant && { price, totalPrice }),
          attributes: [
            ...cartItemAttrs,
            {
              optionId: qtyDrivenAttr?.optionId ?? "",
              optionValue: optionValueId,
            },
          ],
        };
      }),
    };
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
    prepareAddToCartPayload,
    hasItemUpdateError,
    validateCartQuantity,
    setValidateCartQuantity,
    setIsAddToCartLoading,
  };
};
