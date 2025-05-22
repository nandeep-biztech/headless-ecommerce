import {
  ProductFormattedPrices,
  ProductPrices,
} from "@/components/ProductDetail/ProductDetail.types";
import {
  CartAPI,
  ProductAPI,
  QuoteAPI,
  WishlistAPI,
} from "headless-api-wrapper-types";
import {
  CartWishListFormData,
  PrintingMethodFormData,
} from "headless-ui-components/Cart/CartForm";
import { useCallback, useState, useRef, SetStateAction, Dispatch } from "react";
import { useDesignerTool } from "./useDesignerTool";
import { AttributeOptions } from "headless-ui-components/ProductDetails";

interface ProductDetailActionsProps {
  baseProduct: ProductAPI.ProductDetailsResult;
  currentProductDetails: ProductAPI.ProductDetailsResult;
  matchingVariants: ProductAPI.ConfigurableProductLinks[];
  quantityEnabledAttribute: string | undefined;
  isUpdateCartItem: boolean;
  isUpdateWishlistItem: boolean;
  isRFQEnabled: boolean;
  handleAddToCart: (
    data: Omit<CartAPI.AddToCartRequest, "storeId" | "cartId">,
    reset: () => void,
    isUpdateWishlistItem: boolean
  ) => Promise<boolean>;
  handleUpdateCartItem: (
    data: Omit<CartAPI.CartItemUpdateRequest, "storeId" | "cartId">,
    reset: () => void
  ) => Promise<void>;
  isAddToCartLoading: boolean;
  handleAddToWishlist: (
    payload: Omit<WishlistAPI.AddToWishlistRequest, "storeId">,
    isUpdateCartItem: boolean,
    reset?: () => void
  ) => Promise<boolean>;
  handleAddToQuote: (
    data: Omit<QuoteAPI.AddToQuoteRequest, "storeId" | "quoteId">,
    reset: () => void,
    isUpdateWishlistItem: boolean
  ) => Promise<boolean>;
  setPriceBreakdown: React.Dispatch<
    React.SetStateAction<ProductFormattedPrices>
  >;
  getFormattedProductPrices: (
    productPrices: ProductPrices
  ) => ProductFormattedPrices;
  getProductPrices: (quantity?: number) => ProductPrices;
  prepareAddToCartPayload: (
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
      savedTierRulePercentage?: number | null
    ) => number,
    applicableTierPriceRule: ProductAPI.TierPrice | null,
    qtyEnabledAttribute?: string,
    isRFQEnabled?: boolean
  ) => Omit<CartAPI.AddToCartRequest, "cartId" | "storeId">;
  setValidateCartQuantity: Dispatch<SetStateAction<boolean>>;
  updateItemToWishlist: (
    payload: Omit<
      WishlistAPI.UpdateWishlistItemRequest,
      "storeId" | "currencyCode"
    >,
    reset?: () => void
  ) => Promise<boolean>;
  setAttributeValues: Dispatch<
    SetStateAction<{
      [key: string]: AttributeOptions;
    }>
  >;
  setCustomOptionsValues: Dispatch<SetStateAction<CartAPI.CartItemOptions[]>>;
  cartItemId: string;
  wishlistItemId: number;
  getPriceByQtyAndAttributes: (
    enteredQty: number | null,
    customOptionFormValues: CartAPI.AddToCartOption[],
    printingMethodFormValues: PrintingMethodFormData[],
    matchingVariant?: ProductAPI.ConfigurableProductLinks,
    shouldReturnFormattedPrice?: boolean
  ) => ProductPrices | ProductFormattedPrices;
  applyCustomOptionPrice: (
    customOptionPriceType: string,
    customOptionPrice: number,
    savedTierRulePercentage?: number | null
  ) => number;
  applicableTierPriceRule: ProductAPI.TierPrice | null;
  setAttributeFormValues: Dispatch<
    SetStateAction<
      {
        optionId: string;
        optionValue: string | string[];
        qty?: {
          [key: string]: number;
        };
        productId?: {
          [key: string]: number;
        };
      }[]
    >
  >;
  setCustomOptionFormValues: Dispatch<
    SetStateAction<CartAPI.AddToCartOption[]>
  >;
  setPrintingMethodFormValues: Dispatch<
    SetStateAction<PrintingMethodFormData[]>
  >;
  setCartItemResponse: Dispatch<
    SetStateAction<CartAPI.CartItemEditResponse["data"] | null | undefined>
  >;
  setWishlistItemResponse: Dispatch<
    SetStateAction<
      WishlistAPI.WishlistOptionsResponse["data"] | null | undefined
    >
  >;
}

export const useProductDetailActions = ({
  baseProduct,
  currentProductDetails,
  matchingVariants,
  quantityEnabledAttribute,
  isUpdateCartItem,
  isUpdateWishlistItem,
  isRFQEnabled,
  handleAddToCart,
  handleUpdateCartItem,
  handleAddToWishlist,
  handleAddToQuote,
  setPriceBreakdown,
  getFormattedProductPrices,
  getProductPrices,
  prepareAddToCartPayload,
  setValidateCartQuantity,
  updateItemToWishlist,
  setAttributeValues,
  setCustomOptionsValues,
  cartItemId,
  wishlistItemId,
  getPriceByQtyAndAttributes,
  applyCustomOptionPrice,
  applicableTierPriceRule,
  setAttributeFormValues,
  setCustomOptionFormValues,
  setPrintingMethodFormValues,
  setCartItemResponse,
  setWishlistItemResponse,
}: ProductDetailActionsProps) => {
  const { setUpDesignerData, redirectToDesignerTool } = useDesignerTool(
    getPriceByQtyAndAttributes
  );
  const [isWishlistSubmitting, setIsWishlistSubmitting] = useState(false);
  const attributesSelectorRef = useRef<{
    resetSelectedValues: () => void;
  } | null>(null);

  const resetSelections = useCallback(() => {
    setCartItemResponse(null);
    setWishlistItemResponse(null);
    setAttributeValues({});
    setCustomOptionsValues([]);
    setAttributeFormValues([]);
    setCustomOptionFormValues([]);
    setPrintingMethodFormValues([]);
    attributesSelectorRef.current?.resetSelectedValues();
  }, [
    setCartItemResponse,
    setWishlistItemResponse,
    setAttributeValues,
    setCustomOptionsValues,
    setAttributeFormValues,
    setCustomOptionFormValues,
    setPrintingMethodFormValues,
  ]);

  const handleAddToCartAction = useCallback(
    async (data: CartWishListFormData, reset: () => void): Promise<boolean> => {
      try {
        if (data.qty === 0) {
          setValidateCartQuantity(true);
          return false;
        }

        await handleAddToCart(
          prepareAddToCartPayload(
            data,
            {
              sku: baseProduct.sku,
              id: baseProduct.id.toString(),
              associatedProductId: currentProductDetails.id.toString(),
              associatedProductPrice:
                currentProductDetails.discountedPrice === 0
                  ? currentProductDetails.basePrice
                  : currentProductDetails.discountedPrice,
            },
            matchingVariants,
            baseProduct.options ?? [],
            applyCustomOptionPrice,
            applicableTierPriceRule,
            quantityEnabledAttribute
          ),
          reset,
          isUpdateWishlistItem
        );

        if (isUpdateWishlistItem) {
          window.history.pushState(null, "", `?`);
        }

        resetSelections();
        setPriceBreakdown(getFormattedProductPrices(getProductPrices()));
        return true;
      } catch {
        return false;
      }
    },
    [
      handleAddToCart,
      prepareAddToCartPayload,
      baseProduct.sku,
      baseProduct.id,
      baseProduct.options,
      currentProductDetails.id,
      currentProductDetails.discountedPrice,
      currentProductDetails.basePrice,
      matchingVariants,
      applyCustomOptionPrice,
      applicableTierPriceRule,
      quantityEnabledAttribute,
      isUpdateWishlistItem,
      setPriceBreakdown,
      getFormattedProductPrices,
      getProductPrices,
      resetSelections,
      setValidateCartQuantity,
    ]
  );

  const handleUpdateCartItemAction = useCallback(
    async (data: CartWishListFormData, reset: () => void): Promise<boolean> => {
      try {
        if (data.qty === 0) {
          setValidateCartQuantity(true);
          return false;
        }

        await handleUpdateCartItem(
          {
            items: [
              {
                sku: baseProduct.sku,
                itemId: Number(cartItemId),
                qty: data.qty,
                productId: baseProduct.id.toString(),
                attributes: data.attributes,
              },
            ],
            options: data.options,
          },
          reset
        );

        resetSelections();
        setPriceBreakdown(getFormattedProductPrices(getProductPrices()));
        return true;
      } catch {
        return false;
      }
    },
    [
      handleUpdateCartItem,
      baseProduct.sku,
      baseProduct.id,
      cartItemId,
      setPriceBreakdown,
      getFormattedProductPrices,
      getProductPrices,
      resetSelections,
      setValidateCartQuantity,
    ]
  );

  const handleAddToWishlistAction = useCallback(
    async (
      data: CartWishListFormData,
      reset?: () => void
    ): Promise<boolean> => {
      try {
        setIsWishlistSubmitting(true);
        await handleAddToWishlist(
          { sku: baseProduct.sku, ...data },
          isUpdateCartItem,
          reset
        );

        if (isUpdateCartItem) {
          window.history.pushState(null, "", `?`);
        }

        resetSelections();
        setPriceBreakdown(getFormattedProductPrices(getProductPrices()));
        setIsWishlistSubmitting(false);
        return true;
      } catch {
        return false;
      }
    },
    [
      handleAddToWishlist,
      baseProduct,
      isUpdateCartItem,
      setPriceBreakdown,
      getFormattedProductPrices,
      getProductPrices,
      resetSelections,
    ]
  );

  const handleUpdateWishlistItemAction = useCallback(
    async (data: CartWishListFormData, reset: () => void): Promise<boolean> => {
      try {
        setIsWishlistSubmitting(true);
        await updateItemToWishlist(
          { wishlistItemId, sku: baseProduct.sku, ...data },
          reset
        );
        window.history.pushState(null, "", `?`);
        resetSelections();
        setPriceBreakdown(getFormattedProductPrices(getProductPrices()));
        setIsWishlistSubmitting(false);
        return true;
      } catch {
        return false;
      }
    },
    [
      updateItemToWishlist,
      wishlistItemId,
      baseProduct.sku,
      setPriceBreakdown,
      getFormattedProductPrices,
      getProductPrices,
      resetSelections,
    ]
  );

  const designItButtonHandler = useCallback(
    (data: CartWishListFormData, reset: () => void) => {
      if (currentProductDetails) {
        const requiredDesignerData = {
          productDetails: {
            id: currentProductDetails.id.toString(),
            designLink: currentProductDetails.designLink,
            configurableProductLinks: baseProduct.configurableProductLinks,
            customOptions: baseProduct.options ?? [],
          },
          formData: data,
          configurableProduct: {
            id: baseProduct.id.toString(),
            sku: baseProduct.sku,
            isPdEnable: baseProduct.isPdEnable,
            designLink: baseProduct.designLink,
          },
          qtyEnabledAttribute: Boolean(quantityEnabledAttribute),
        };
        const { designerLink, designerToolData } =
          setUpDesignerData(requiredDesignerData);
        redirectToDesignerTool(designerLink, designerToolData);
      }
      reset();
    },
    [
      currentProductDetails,
      baseProduct,
      quantityEnabledAttribute,
      redirectToDesignerTool,
      setUpDesignerData,
    ]
  );

  const handleQuoteClick = useCallback(
    async (data: CartWishListFormData, reset: () => void) => {
      await handleAddToQuote(
        prepareAddToCartPayload(
          data,
          {
            sku: baseProduct.sku,
            id: baseProduct.id.toString(),
            associatedProductId: currentProductDetails.id.toString(),
            associatedProductPrice:
              currentProductDetails.discountedPrice === 0
                ? currentProductDetails.basePrice
                : currentProductDetails.discountedPrice,
          },
          matchingVariants,
          baseProduct.options ?? [],
          applyCustomOptionPrice,
          applicableTierPriceRule,
          quantityEnabledAttribute,
          isRFQEnabled
        ),
        reset,
        isUpdateWishlistItem
      );
    },
    [
      handleAddToQuote,
      prepareAddToCartPayload,
      baseProduct.sku,
      baseProduct.id,
      baseProduct.options,
      currentProductDetails.id,
      currentProductDetails.discountedPrice,
      currentProductDetails.basePrice,
      matchingVariants,
      applyCustomOptionPrice,
      applicableTierPriceRule,
      quantityEnabledAttribute,
      isRFQEnabled,
      isUpdateWishlistItem,
    ]
  );

  return {
    handleAddToCartAction,
    handleUpdateCartItemAction,
    handleAddToWishlistAction,
    handleUpdateWishlistItemAction,
    designItButtonHandler,
    handleQuoteClick,
    attributesSelectorRef,
    isWishlistSubmitting,
  };
};
