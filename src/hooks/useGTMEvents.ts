import { useCallback } from "react";
import { CartAPI, ProductAPI } from "headless-api-wrapper-types";
import {
  trackViewItemList,
  trackSelectItem,
  trackViewItem,
  trackAddToCart,
  trackRemoveFromCart,
  trackViewCart,
  trackBeginCheckout,
  trackAddShippingInfo,
  trackAddPaymentInfo,
  trackPurchase,
} from "headless-analytics-scripts";
import {
  createGTMItems,
  createSingleGTMItem,
  getItemListName,
  getItemListId,
  calculateTotalValue,
  getGTMPriceData,
} from "@/utils/gtmEvents";
import { useSetting } from "@/contexts/SettingContext";
import Cookies from "js-cookie";
import { TaxOptions } from "@/constants";
import { GTM_EVENTS } from "@/constants/gtmEvents";

/**
 * Helper function to check if a GTM event is allowed
 */
const isEventAllowed = (
  eventName: string,
  allowedEvents: string[]
): boolean => {
  return allowedEvents.includes(eventName);
};

/**
 * Custom hook for GTM e-commerce event tracking
 */
export const useGTMEvents = () => {
  const { currencySettings, miscellaneousSettings, cartTaxSettings } =
    useSetting();

  // Get allowed events from settings
  const allowedEvents =
    miscellaneousSettings?.googleTagManager?.googleAnalytics?.events || [];

  // Track view item list (category/search pages)
  const trackViewItemListEvent = useCallback(
    (
      products: ProductAPI.Product[],
      options: {
        productListTitle?: string;
        isSearchPage?: boolean;
        searchText?: string;
      } = {}
    ) => {
      // Check if event is allowed
      if (!isEventAllowed(GTM_EVENTS.VIEW_ITEM_LIST, allowedEvents)) {
        return;
      }

      const {
        productListTitle,
        isSearchPage = false,
        searchText = "",
      } = options;
      const currency =
        Cookies.get("CURRENT_CURRENCY") ?? currencySettings.default;

      const gtmItems = createGTMItems(
        products.map((product) => {
          const priceData = getGTMPriceData(product.price, product.finalPrice);
          return {
            sku: product.sku,
            name: product.name,
            price: priceData.price,
            discount: priceData.discount,
            categories: product.categoryLinks?.map(
              (category) => category.categoryName ?? ""
            ),
            qty: product.qty ?? 1,
          };
        })
      );
      const itemListName = getItemListName(
        isSearchPage,
        searchText,
        productListTitle
      );
      const itemListId = getItemListId(
        isSearchPage,
        productListTitle,
        searchText
      );

      trackViewItemList({
        item_list_name: itemListName,
        item_list_id: itemListId,
        items: gtmItems,
        currency,
      });
    },
    [currencySettings, allowedEvents]
  );

  // Track select item (product clicked from list)
  const trackSelectItemEvent = useCallback(
    (
      product: ProductAPI.Product,
      options: {
        productListTitle?: string;
        isSearchPage?: boolean;
        searchText?: string;
      } = {}
    ) => {
      // Check if event is allowed
      if (!isEventAllowed(GTM_EVENTS.SELECT_ITEM, allowedEvents)) {
        return;
      }

      const {
        productListTitle = "",
        isSearchPage = false,
        searchText = "",
      } = options;

      const priceData = getGTMPriceData(product.price, product.finalPrice);
      const gtmItem = createSingleGTMItem({
        sku: product.sku,
        name: product.name,
        price: priceData.price,
        discount: priceData.discount,
        categories:
          product.categoryLinks?.map(
            (category) => category.categoryName ?? ""
          ) ?? [],
        qty: product.qty ?? 1,
      });
      const itemListName = getItemListName(
        isSearchPage,
        searchText,
        productListTitle
      );
      const itemListId = getItemListId(
        isSearchPage,
        productListTitle,
        searchText
      );

      trackSelectItem({
        items: [gtmItem],
        item_list_name: itemListName,
        item_list_id: itemListId,
      });
    },
    [currencySettings, allowedEvents]
  );

  // Track view item (product detail page view)
  const trackViewItemEvent = useCallback(
    (product: ProductAPI.ProductDetailsResult) => {
      // Check if event is allowed
      if (!isEventAllowed(GTM_EVENTS.VIEW_ITEM, allowedEvents)) {
        return;
      }

      const currency =
        Cookies.get("CURRENT_CURRENCY") ?? currencySettings.default;

      const productDetails: ProductAPI.Product = {
        id: product.id,
        sku: product.sku || "",
        name: product.name || "",
        mediaGalleryEntries: product.mediaGalleryEntries || [],
        qty: product.qty || 1,
        customAttributes:
          (product.customAttributes as unknown as ProductAPI.Product["customAttributes"]) ||
          {},
        price: product.basePrice || 0,
        websiteIds: product.websiteIds || [],
        typeId: product.typeId || "",
        discountAmount: product.discountedPrice
          ? product.basePrice - product.discountedPrice
          : null,
        categories: product.categoryLinks.map(
          (category) => category.categoryName ?? ""
        ),
        priceWithoutCurrencyCode: product.basePrice || 0,
        finalPriceWithoutCurrencyCode: product.basePrice || 0,
      };

      const priceData = getGTMPriceData(
        productDetails.price,
        product.discountedPrice
      );
      const gtmItem = createSingleGTMItem({
        sku: productDetails.sku,
        name: productDetails.name,
        price: priceData.price,
        discount: priceData.discount,
        categories:
          productDetails.categoryLinks?.map(
            (category) => category.categoryName ?? ""
          ) ?? [],
        qty: productDetails.qty ?? 1,
      });
      const value = calculateTotalValue([gtmItem]);

      trackViewItem({
        value,
        currency,
        items: [gtmItem],
      });
    },
    [currencySettings, allowedEvents]
  );

  // Track add to cart (product added to cart)
  const trackAddToCartEvent = useCallback(
    (cartItems: CartAPI.CartItem[]) => {
      // Check if event is allowed
      if (!isEventAllowed(GTM_EVENTS.ADD_TO_CART, allowedEvents)) {
        return;
      }

      const currency =
        Cookies.get("CURRENT_CURRENCY") ?? currencySettings.default;

      const gtmItems = createGTMItems(
        cartItems.map((cartItem: CartAPI.CartItem) => {
          const priceData = getGTMPriceData(cartItem.price);
          return {
            sku: cartItem.sku,
            price: priceData.price,
            discount: priceData.discount,
            qty: cartItem.qty || 1,
          };
        })
      );

      const value = calculateTotalValue(gtmItems);

      trackAddToCart({
        value,
        currency,
        items: gtmItems,
      });
    },
    [currencySettings, allowedEvents]
  );

  // Track remove from cart (product removed from cart)
  const trackRemoveFromCartEvent = useCallback(
    (cartItems: CartAPI.Item[]) => {
      // Check if event is allowed
      if (!isEventAllowed(GTM_EVENTS.REMOVE_FROM_CART, allowedEvents)) {
        return;
      }

      const currency =
        Cookies.get("CURRENT_CURRENCY") ?? currencySettings.default;

      const gtmItems = createGTMItems(
        cartItems.map((cartItem: CartAPI.Item) => {
          const price =
            cartTaxSettings?.price === TaxOptions.INCLUDING_TAX
              ? cartItem.basePriceInclTax || 0
              : cartItem.basePrice || 0;

          return {
            name: cartItem.name,
            sku: cartItem.sku,
            price,
            discount: cartItem.baseDiscountAmount || 0,
            qty: cartItem.qty || 1,
          };
        })
      );

      const value = calculateTotalValue(gtmItems);

      trackRemoveFromCart({
        value,
        currency,
        items: gtmItems,
      });
    },
    [currencySettings, allowedEvents]
  );

  // Track view cart (user views shopping cart)
  const trackViewCartEvent = useCallback(
    (cartItems: CartAPI.Item[]) => {
      // Check if event is allowed
      if (!isEventAllowed(GTM_EVENTS.VIEW_CART, allowedEvents)) {
        return;
      }

      const currency =
        Cookies.get("CURRENT_CURRENCY") ?? currencySettings.default;

      const gtmItems = createGTMItems(
        cartItems.map((cartItem: CartAPI.Item) => {
          const price =
            cartTaxSettings?.price === TaxOptions.INCLUDING_TAX
              ? cartItem.basePriceInclTax || 0
              : cartItem.basePrice || 0;

          return {
            name: cartItem.name,
            sku: cartItem.sku,
            price,
            discount: cartItem.baseDiscountAmount || 0,
            qty: cartItem.qty || 1,
          };
        })
      );

      const value = calculateTotalValue(gtmItems);

      trackViewCart({
        value,
        currency,
        items: gtmItems,
      });
    },
    [currencySettings, cartTaxSettings, allowedEvents]
  );

  // Track begin checkout (user starts checkout process)
  const trackBeginCheckoutEvent = useCallback(
    (cartItems: CartAPI.Item[]) => {
      // Check if event is allowed
      if (!isEventAllowed(GTM_EVENTS.BEGIN_CHECKOUT, allowedEvents)) {
        return;
      }

      const currency =
        Cookies.get("CURRENT_CURRENCY") ?? currencySettings.default;

      const gtmItems = createGTMItems(
        cartItems.map((cartItem: CartAPI.Item) => {
          const price =
            cartTaxSettings?.price === TaxOptions.INCLUDING_TAX
              ? cartItem.basePriceInclTax || 0
              : cartItem.basePrice || 0;

          return {
            name: cartItem.name,
            sku: cartItem.sku,
            price,
            discount: cartItem.baseDiscountAmount || 0,
            qty: cartItem.qty || 1,
          };
        })
      );

      const value = calculateTotalValue(gtmItems);

      trackBeginCheckout({
        value,
        currency,
        items: gtmItems,
      });
    },
    [currencySettings, cartTaxSettings, allowedEvents]
  );

  // Track add shipping info (user adds shipping information)
  const trackAddShippingInfoEvent = useCallback(
    (cartItems: CartAPI.Item[], carrierTitle?: string) => {
      // Check if event is allowed
      if (!isEventAllowed(GTM_EVENTS.ADD_SHIPPING_INFO, allowedEvents)) {
        return;
      }

      const currency =
        Cookies.get("CURRENT_CURRENCY") ?? currencySettings.default;

      const gtmItems = createGTMItems(
        cartItems.map((cartItem: CartAPI.Item) => {
          const price =
            cartTaxSettings?.price === TaxOptions.INCLUDING_TAX
              ? cartItem.basePriceInclTax || 0
              : cartItem.basePrice || 0;

          return {
            name: cartItem.name,
            sku: cartItem.sku,
            price,
            discount: cartItem.baseDiscountAmount || 0,
            qty: cartItem.qty || 1,
          };
        })
      );

      const value = calculateTotalValue(gtmItems);

      trackAddShippingInfo({
        value,
        currency,
        items: gtmItems,
        ...(carrierTitle && {
          shipping_tier: carrierTitle,
        }),
      });
    },
    [currencySettings, cartTaxSettings, allowedEvents]
  );

  // Track add payment info (user adds payment information)
  const trackAddPaymentInfoEvent = useCallback(
    (cartItems: CartAPI.Item[], paymentMethod?: string) => {
      // Check if event is allowed
      if (!isEventAllowed(GTM_EVENTS.ADD_PAYMENT_INFO, allowedEvents)) {
        return;
      }

      const currency =
        Cookies.get("CURRENT_CURRENCY") ?? currencySettings.default;

      const gtmItems = createGTMItems(
        cartItems.map((cartItem: CartAPI.Item) => {
          const price =
            cartTaxSettings?.price === TaxOptions.INCLUDING_TAX
              ? cartItem.basePriceInclTax || 0
              : cartItem.basePrice || 0;

          return {
            name: cartItem.name,
            sku: cartItem.sku,
            price,
            discount: cartItem.baseDiscountAmount || 0,
            qty: cartItem.qty || 1,
          };
        })
      );

      const value = calculateTotalValue(gtmItems);

      trackAddPaymentInfo({
        value,
        currency,
        items: gtmItems,
        ...(paymentMethod && {
          payment_type: paymentMethod,
        }),
      });
    },
    [currencySettings, cartTaxSettings, allowedEvents]
  );

  // Track purchase (order completed successfully)
  const trackPurchaseEvent = useCallback(
    (
      cartItems: CartAPI.Item[],
      orderData: {
        transactionId: string;
        coupon?: string;
        shipping?: number;
        shippingWithTax?: number;
        tax?: number;
      }
    ) => {
      // Check if event is allowed
      if (!isEventAllowed(GTM_EVENTS.PURCHASE, allowedEvents)) {
        return;
      }

      const currency =
        Cookies.get("CURRENT_CURRENCY") ?? currencySettings.default;

      const gtmItems = createGTMItems(
        cartItems.map((cartItem: CartAPI.Item) => {
          const price =
            cartTaxSettings?.price === TaxOptions.INCLUDING_TAX
              ? cartItem.basePriceInclTax || 0
              : cartItem.basePrice || 0;

          return {
            name: cartItem.name,
            sku: cartItem.sku,
            price,
            discount: cartItem.baseDiscountAmount || 0,
            qty: cartItem.qty || 1,
          };
        })
      );

      const value = calculateTotalValue(gtmItems);

      trackPurchase({
        transactionId: orderData.transactionId,
        value,
        currency,
        items: gtmItems,
        ...(orderData.coupon && { coupon: orderData.coupon }),
        ...(orderData.shipping && {
          shipping:
            cartTaxSettings?.shipping === TaxOptions.INCLUDING_TAX
              ? orderData.shippingWithTax
              : orderData.shipping,
        }),
        ...(orderData.tax && { tax: orderData.tax }),
      });
    },
    [currencySettings, cartTaxSettings, allowedEvents]
  );

  return {
    trackViewItemListEvent,
    trackSelectItemEvent,
    trackViewItemEvent,
    trackAddToCartEvent,
    trackRemoveFromCartEvent,
    trackViewCartEvent,
    trackBeginCheckoutEvent,
    trackAddShippingInfoEvent,
    trackAddPaymentInfoEvent,
    trackPurchaseEvent,
  };
};
