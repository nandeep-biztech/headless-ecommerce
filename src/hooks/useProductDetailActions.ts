import {
  ProductFormattedPrices,
  ProductPrices,
} from "@/components/ProductDetail/ProductDetail.types";
import {
  CanvasResizingOptionFormData,
  CartAPI,
  CartWishListFormData,
  PrintingMethodFormData,
  ProductAPI,
  QuoteAPI,
  WishlistAPI,
} from "headless-api-wrapper-types";
import { useCallback, useState, useRef, SetStateAction, Dispatch } from "react";
import { useDesignerTool } from "./useDesignerTool";
import { AttributeOptions } from "headless-ui-components/ProductDetails";
import { useRouter } from "next/navigation";
import { useLocalization } from "@/contexts/LocalizationContext";
import { ROUTES } from "@/constants/route";
import { useDesignerOverlay } from "headless-form-based/contexts";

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
    data: Omit<CartAPI.CartItemUpdateRequest, "storeId" | "cartId">
  ) => Promise<CartAPI.CartItemUpdateResponse | boolean>;
  isAddToCartLoading: boolean;
  handleAddToWishlist: (
    payload: Omit<WishlistAPI.AddToWishlistRequest, "storeId">,
    isUpdateCartItem: boolean,
    reset?: () => void
  ) => Promise<boolean>;
  handleAddToQuote: (
    data: Omit<QuoteAPI.QuoteItemAddRequest, "storeId" | "quoteId">,
    reset: () => void,
    isUpdateWishlistItem: boolean,
    isUpdateQuoteItem: boolean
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
  ) => Omit<
    CartAPI.AddToCartRequest | QuoteAPI.QuoteItemAddRequest,
    "cartId" | "storeId"
  >;
  setValidateCartQuantity: Dispatch<SetStateAction<boolean>>;
  updateItemToWishlist: (
    payload: Omit<
      WishlistAPI.UpdateWishlistItemRequest,
      "storeId" | "currencyCode"
    >
  ) => Promise<WishlistAPI.UpdateWishlistItemResponse | boolean>;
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
    attributeFormValues: CartWishListFormData["attributes"],
    printingMethodFormValues: PrintingMethodFormData[],
    canvasResizingOptionFormValues: CanvasResizingOptionFormData,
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
  setQuantity: Dispatch<SetStateAction<number>>;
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
  };
  quoteItemId: number;
  cartItemResponse?: CartAPI.CartItemEditResponse["data"];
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
  quoteItemId,
  getPriceByQtyAndAttributes,
  applyCustomOptionPrice,
  applicableTierPriceRule,
  setAttributeFormValues,
  setCustomOptionFormValues,
  setPrintingMethodFormValues,
  getCustomOptionTierPrices,
  setQuantity,
  cartItemResponse,
}: ProductDetailActionsProps) => {
  const router = useRouter();
  const { storeURL, localization } = useLocalization();
  const { setUpDesignerData, redirectToDesignerTool } = useDesignerTool(
    getPriceByQtyAndAttributes
  );
  const [isWishlistSubmitting, setIsWishlistSubmitting] = useState(false);

  const { openDesignerOverlay } = useDesignerOverlay();
  const attributesSelectorRef = useRef<{
    resetSelectedValues: () => void;
  } | null>(null);

  // Get default custom option values from base product options
  const getDefaultCustomOptionsValues = useCallback(
    (productOptions: ProductAPI.ProductOption[]): CartAPI.CartItemOptions[] => {
      const defaultOptionsValues: CartAPI.CartItemOptions[] = [];

      // Option types that support multiple selections
      const multipleSelectionTypes = ["multiple", "checkbox"];

      productOptions.forEach((option) => {
        const optionId = option.optionId.toString();
        const isMultipleSelection = multipleSelectionTypes.includes(
          option.type || ""
        );

        if (isMultipleSelection) {
          // For multiple selection, find all default values
          const defaultOptions = option.values?.filter(
            (value) => value.isDefault
          );
          if (defaultOptions && defaultOptions.length > 0) {
            defaultOptionsValues.push({
              optionId,
              optionValue: defaultOptions
                .map((value) => value.optionTypeId.toString())
                .join(","),
            } as CartAPI.CartItemOptions);
          }
          return;
        }

        // For single selection, find the first default value
        const defaultOption = option.values?.find((value) => value.isDefault);
        if (!defaultOption) return;

        defaultOptionsValues.push({
          optionId,
          optionValue: defaultOption.optionTypeId.toString(),
        } as CartAPI.CartItemOptions);
      });

      return defaultOptionsValues;
    },
    []
  );

  const resetSelections = useCallback(() => {
    setQuantity(1);
    setAttributeValues({});
    setCustomOptionsValues(
      getDefaultCustomOptionsValues(baseProduct.options ?? [])
    );
    setAttributeFormValues([]);
    setCustomOptionFormValues([]);
    setPrintingMethodFormValues([]);
    attributesSelectorRef.current?.resetSelectedValues();
  }, [
    baseProduct.options,
    getDefaultCustomOptionsValues,
    setAttributeValues,
    setCustomOptionsValues,
    setAttributeFormValues,
    setCustomOptionFormValues,
    setPrintingMethodFormValues,
    setQuantity,
  ]);

  const handleAddToCartAction = useCallback(
    async (data: CartWishListFormData, reset: () => void): Promise<boolean> => {
      try {
        if (data.qty === 0) {
          setValidateCartQuantity(true);
          return false;
        }

        return await handleAddToCart(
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
            getCustomOptionTierPrices,
            applicableTierPriceRule,
            quantityEnabledAttribute
          ),
          reset,
          isUpdateWishlistItem
        ).then((response) => {
          if (response) {
            if (isUpdateWishlistItem) {
              router.push(
                `${storeURL}${ROUTES.MYACCOUNT_WISHLIST
                }?alert_type=success&alert_message=${encodeURIComponent(
                  localization.messages.cart.addToCartSuccess
                )}`
              );
            }

            resetSelections();
            setPriceBreakdown(getFormattedProductPrices(getProductPrices()));
          }
          return response;
        });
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
      getCustomOptionTierPrices,
      applicableTierPriceRule,
      quantityEnabledAttribute,
      isUpdateWishlistItem,
      setValidateCartQuantity,
      resetSelections,
      setPriceBreakdown,
      getFormattedProductPrices,
      getProductPrices,
      router,
      storeURL,
      localization.messages.cart.addToCartSuccess,
    ]
  );

  const handleUpdateCartItemAction = useCallback(
    async (data: CartWishListFormData) => {
      if (data.qty === 0) {
        setValidateCartQuantity(true);
        return;
      }

      await handleUpdateCartItem({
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
      });
    },
    [
      handleUpdateCartItem,
      baseProduct.sku,
      baseProduct.id,
      cartItemId,
      setValidateCartQuantity,
    ]
  );

  const handleUpdateQuoteItemAction = useCallback(
    async (data: CartWishListFormData, reset: () => void) => {
      if (data.qty === 0) {
        setValidateCartQuantity(true);
        return;
      }

      const quotePayload = prepareAddToCartPayload(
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
        getCustomOptionTierPrices,
        applicableTierPriceRule,
        quantityEnabledAttribute,
        isRFQEnabled
      ) as QuoteAPI.QuoteItemAddRequest;

      await handleAddToQuote(
        { ...quotePayload, quoteItemId },
        reset,
        isUpdateCartItem,
        true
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
      getCustomOptionTierPrices,
      applicableTierPriceRule,
      quantityEnabledAttribute,
      isRFQEnabled,
      isUpdateWishlistItem,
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
        return await handleAddToWishlist(
          { sku: baseProduct.sku, ...data },
          isUpdateCartItem,
          reset
        ).then((response) => {
          if (response) {
            if (isUpdateCartItem) {
              router.push(
                `${storeURL}${ROUTES.CART
                }?alert_type=success&alert_message=${encodeURIComponent(
                  localization.messages.cart.moveToWishlistSuccess
                )}`
              );
            } else {
              resetSelections();
              setPriceBreakdown(getFormattedProductPrices(getProductPrices()));
            }
          }
          setIsWishlistSubmitting(false);
          return response;
        });
      } catch {
        return false;
      }
    },
    [
      handleAddToWishlist,
      baseProduct.sku,
      isUpdateCartItem,
      resetSelections,
      setPriceBreakdown,
      getFormattedProductPrices,
      getProductPrices,
      router,
      storeURL,
      localization.messages.cart.moveToWishlistSuccess,
    ]
  );

  const handleUpdateWishlistItemAction = useCallback(
    async (
      data: CartWishListFormData
    ): Promise<WishlistAPI.UpdateWishlistItemResponse | boolean> => {
      try {
        setIsWishlistSubmitting(true);
        return await updateItemToWishlist({
          wishlistItemId,
          sku: baseProduct.sku,
          ...data,
        }).then((response) => {
          if (typeof response === "object") {
            router.push(
              `${storeURL}${ROUTES.MYACCOUNT_WISHLIST
              }?alert_type=success&alert_message=${encodeURIComponent(
                response.message ??
                localization.messages.wishlist.updateToWishlistSuccess
              )}`
            );
          }
          if (!response) setIsWishlistSubmitting(false);
          return response;
        });
      } catch {
        setIsWishlistSubmitting(false);
        return false;
      }
    },
    [
      updateItemToWishlist,
      wishlistItemId,
      baseProduct.sku,
      router,
      storeURL,
      localization.messages.wishlist.updateToWishlistSuccess,
    ]
  );

  const designItButtonHandler = useCallback(
    (customParam: string) =>
      (data: CartWishListFormData, reset: () => void) => {
        const cartFormPayload = prepareAddToCartPayload(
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
          getCustomOptionTierPrices,
          applicableTierPriceRule,
          quantityEnabledAttribute
        )
        
        // Add selected quantity from quantityOptions as an option
        const updatedFormData = { ...data };
        if (baseProduct.quantityOptions && Object.keys(baseProduct.quantityOptions).length != 0 && data.qty) {
          const quantityOptions = baseProduct.quantityOptions.options ?? baseProduct.quantityOptions.values ?? [];
          const matchingQuantityOption = quantityOptions.find(
            (option) => Number(option.title) === data.qty
          );

          if (matchingQuantityOption && baseProduct.quantityOptions.optionId) {
            const quantityOptionPayload = {
              optionId: baseProduct.quantityOptions.optionId.toString(),
              optionValue: matchingQuantityOption.optionTypeId.toString(),
              price: matchingQuantityOption.price || 0,
            };
            
            // Add to formData.options for setUpDesignerData
            updatedFormData.options = [
              ...(updatedFormData.options || []),
              quantityOptionPayload,
            ];
            
            // Also add to cartFormPayload.options for sumOfOptionsPrice calculation
            cartFormPayload.options = [
              ...(cartFormPayload.options || []),
              quantityOptionPayload,
            ];
          }
        }
        
        if (currentProductDetails) {
          const requiredDesignerData = {
            productDetails: {
              id: currentProductDetails.id.toString(),
              designLink: currentProductDetails.designLink,
              configurableProductLinks: baseProduct.configurableProductLinks,
              customOptions: baseProduct.options ?? [],
              ...(baseProduct.templateId
                ? { templateId: baseProduct.templateId }
                : {}),
            },
            formData: updatedFormData,
            configurableProduct: {
              id: baseProduct.id.toString(),
              sku: baseProduct.sku,
              isPdEnable: baseProduct.isPdEnable,
              designLink: baseProduct.designLink,
            },
            sumOfOptionsPrice:
              cartFormPayload.options?.reduce(
                (sum, option) => sum + (option.price || 0),
                0
              ) || 0,
            qtyEnabledAttribute: Boolean(quantityEnabledAttribute),
            // Check for form-based options and create cart_data structure
            ...(() => {
              const formBasedOption = cartItemResponse?.attributes?.find(
                (attr: CartAPI.ItemAttribute) =>
                  attr.isFormBased === true && attr.code === "product_design"
              );

              if (formBasedOption && cartItemResponse) {
                const cart_data = {
                  item_id: cartItemId,
                  options: [
                    {
                      design_id: formBasedOption.designId || "",
                      custom_view: formBasedOption.customView || false,
                      ...(formBasedOption.isFormBased && {
                        isFormBased: formBasedOption.isFormBased,
                      }),
                      label: formBasedOption.label,
                      value: formBasedOption.value,
                      code: formBasedOption.code || "",
                    },
                  ],
                  product_id:
                    currentProductDetails?.id.toString() ||
                    baseProduct.id.toString(),
                };
                const item = cartItemId;
                return { cartFormDataForFormBasedOptions: { cart_data, item } };
              }
              return {};
            })(),
          };
          console.log("requiredDesignerData", requiredDesignerData);
          const { designerLink, designerToolData } =
            setUpDesignerData(requiredDesignerData);
          if (customParam === "formBased") {
            openDesignerOverlay({
              action: designerLink,
              data: designerToolData,
            });
          } else {
            redirectToDesignerTool(designerLink, designerToolData);
            reset();
          }
        }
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
          getCustomOptionTierPrices,
          applicableTierPriceRule,
          quantityEnabledAttribute,
          isRFQEnabled
        ) as QuoteAPI.QuoteItemAddRequest,
        reset,
        isUpdateWishlistItem,
        false
      ).then((response) => {
        if (response) {
          if (isUpdateWishlistItem) {
            window.history.pushState(null, "", `?`);
          }

          resetSelections();
          setPriceBreakdown(getFormattedProductPrices(getProductPrices()));
        }
        return response;
      });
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
      getCustomOptionTierPrices,
      applicableTierPriceRule,
      quantityEnabledAttribute,
      isRFQEnabled,
      isUpdateWishlistItem,
      resetSelections,
      setPriceBreakdown,
      getFormattedProductPrices,
      getProductPrices,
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
    handleUpdateQuoteItemAction,
  };
};
