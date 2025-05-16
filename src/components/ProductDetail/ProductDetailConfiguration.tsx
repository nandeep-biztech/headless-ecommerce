import { FormProvider } from "react-hook-form";
import {
  useMemo,
  useState,
  useEffect,
  useCallback,
  Dispatch,
  SetStateAction,
} from "react";
import { useSearchParams } from "next/navigation";
import {
  CartAPI,
  ProductAPI,
  QuoteAPI,
  WishlistAPI,
} from "headless-api-wrapper-types";
import {
  ProcessParams,
  ProcessResult,
  useProductDetail,
} from "@/hooks/useProductDetail";
import { useRef } from "react";
import {
  AttributeOptions,
  AttributeSelector,
  CustomOptions,
  PrintingMethods,
} from "headless-ui-components/ProductDetails";
import { productDetailLocalization } from "../ProductDetail/DetailLocalization";
import { useLocalization } from "@/contexts/LocalizationContext";
import Image from "next/image";
import ProductDetailActions from "./ProductDetailActions";
import {
  CartWishListFormData,
  SelectedPrintingMethod,
  SubmissionMode,
  useCartWishlistForm,
} from "headless-ui-components/Cart/CartForm";
import { useDesignerTool } from "@/hooks/useDesignerTool";
import { useSetting } from "@/contexts/SettingContext";

interface Props {
  baseProduct: ProductAPI.ProductDetailsResult;
  currentProductDetails: ProductAPI.ProductDetailsResult;
  getSelectedPrintingMethod: (
    product: ProductAPI.ProductDetailsResult
  ) => SelectedPrintingMethod;
  getPrintingMethods: (
    product: ProductAPI.ProductDetailsResult
  ) => ProductAPI.LocationWisePrintingMethod[];
  processAttributes: (
    attributes: ProductAPI.ProductAttribute[],
    qtyEnabledAttribute?: string
  ) => ProductAPI.ProductAttribute[];
  customerGroupId: string;
  currentLocale?: string;
  currentCurrency: () => {
    currencyName: string;
    currencySymbol: string;
    currencyRate: string;
  };
  setPriceBreakdown: React.Dispatch<
    React.SetStateAction<{
      basePrice: string | null;
      basePriceExclTax: string | null;
      discountedPrice: string | null;
      discountedPriceExclTax: string | null;
    }>
  >;
  calculateProductPrices: (
    product: ProductAPI.ProductDetailsResult,
    configurableProductLinks: ProductAPI.ConfigurableProductLinks[],
    formatPrice: (price: number) => string
  ) => {
    basePrice: string | null;
    basePriceExclTax: string | null;
    discountedPrice: string | null;
    discountedPriceExclTax: string | null;
  };
  formatPrice: (price: number) => string;
  calculateFinalPrice: (
    matchingVariants: ProductAPI.ConfigurableProductLinks[],
    qtyDrivenAttributeID: string,
    formValues: CartWishListFormData["attributes"],
    isRFQEnabled: boolean
  ) => {
    basePrice: string;
    basePriceExclTax: string;
    discountedPrice: string;
    discountedPriceExclTax: string;
  };
  fetchMatchingVariantDetails: (
    matchingVariant: ProductAPI.ConfigurableProductLinks,
    isUpdatePrice: boolean
  ) => Promise<void>;
  handleAddToWishlist: (
    payload: Omit<WishlistAPI.AddToWishlistRequest, "storeId">,
    isUpdateCartItem: boolean,
    reset?: () => void
  ) => Promise<boolean>;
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
  prepareAddToCartPayload: (
    cartFormData: CartWishListFormData,
    configurableProduct: {
      sku: string;
      id: string;
      associatedProductId: string;
      associatedProductPrice: number;
    },
    matchingVariants: ProductAPI.ConfigurableProductLinks[],
    qtyEnabledAttribute?: string,
    isRFQEnabled?: boolean
  ) => Omit<CartAPI.AddToCartRequest, "cartId" | "storeId">;
  cartItemResponse?: CartAPI.CartItemEditResponse["data"];
  wishlistItemResponse?: WishlistAPI.WishlistOptionsResponse["data"] | null;
  updateItemToWishlist: (
    payload: Omit<
      WishlistAPI.UpdateWishlistItemRequest,
      "storeId" | "currencyCode"
    >,
    reset?: () => void
  ) => Promise<boolean>;
  handleAddToQuote: (
    data: Omit<QuoteAPI.AddToQuoteRequest, "storeId" | "quoteId">,
    reset: () => void,
    isUpdateWishlistItem: boolean
  ) => Promise<boolean>;
  isAddToQuoteLoading: boolean;
  setValidateCartQuantity: Dispatch<SetStateAction<boolean>>;
  validateCartQuantity: boolean;
  processFormValues: ({
    newFormValues,
    attributes,
    quantityEnabledAttribute,
    configurableProductLinks,
  }: ProcessParams) => ProcessResult;
}

const ProductDetailConfiguration = ({
  baseProduct,
  currentProductDetails,
  getSelectedPrintingMethod,
  getPrintingMethods,
  processAttributes,
  customerGroupId,
  currentLocale,
  currentCurrency,
  setPriceBreakdown,
  calculateProductPrices,
  formatPrice,
  calculateFinalPrice,
  fetchMatchingVariantDetails,
  handleAddToWishlist,
  handleAddToCart,
  handleUpdateCartItem,
  prepareAddToCartPayload,
  isAddToCartLoading,
  cartItemResponse,
  wishlistItemResponse,
  updateItemToWishlist,
  handleAddToQuote,
  isAddToQuoteLoading,
  setValidateCartQuantity,
  validateCartQuantity,
  processFormValues,
}: Props) => {
  const searchParams = useSearchParams();
  const { desigerSettings } = useSetting();
  const { setUpDesignerData, redirectToDesignerTool } = useDesignerTool();
  const { taxPriceDisplaySettings, isAddToWishlistEnabled } =
    useProductDetail();
  const [matchingVariants, setMatchingVariants] = useState<
    ProductAPI.ConfigurableProductLinks[]
  >([]);
  const [formValues, setFormValues] = useState<
    CartWishListFormData["attributes"]
  >([]);
  const [customOptionsValues, setCustomOptionsValues] = useState(
    [] as CartAPI.CartItemOptions[]
  );
  const [attributeValues, setAttributeValues] = useState(
    {} as { [key: string]: AttributeOptions }
  );
  const [isWishlistSubmitting, setIsWishlistSubmitting] = useState(false);
  const attributesSelectorRef = useRef<{
    resetSelectedValues: () => void;
  } | null>(null);
  const { localization } = useLocalization();
  const productConfigurationLocalization =
    productDetailLocalization(localization);

  const cartItemId = useMemo(
    () => searchParams.get("cart_item_id") ?? "",
    [searchParams]
  );

  const isUpdateCartItem = Boolean(
    cartItemResponse && Object.keys(cartItemResponse).length
  );

  const wishlistItemId = useMemo(
    () => Number(searchParams.get("wishlist_item_id")) ?? 0,
    [searchParams]
  );

  const isUpdateWishlistItem = Boolean(
    wishlistItemResponse && Object.keys(wishlistItemResponse).length
  );

  const isRFQEnabled =
    desigerSettings.rfqEnable && currentProductDetails.rfqEnable;

  const urlParams = useMemo(() => {
    if (searchParams.has("qty")) {
      return Object.fromEntries(searchParams.entries());
    }
    return {};
  }, [searchParams]);

  const quantityEnabledAttribute =
    cartItemId || wishlistItemId ? undefined : baseProduct.qtyEnabledAttribute;
  const selectedPrintingMethod = getSelectedPrintingMethod(baseProduct);
  const printingMethodLocations = getPrintingMethods(currentProductDetails);
  const attributes = useMemo(() => {
    return processAttributes(
      baseProduct.attributes ?? [],
      quantityEnabledAttribute
    );
  }, [baseProduct.attributes, quantityEnabledAttribute, processAttributes]);

  const form = useCartWishlistForm(
    baseProduct.options ?? [],
    baseProduct.attributes ?? [],
    baseProduct.configurableProductLinks,
    productConfigurationLocalization,
    isRFQEnabled,
    selectedPrintingMethod,
    printingMethodLocations,
    quantityEnabledAttribute
  );
  const { methods } = form;
  const { setValue, formState } = methods;

  const hasValidQuantity = (optionQuantities: Record<string, number>) => {
    return Object.values(optionQuantities || {}).some((qty) => qty > 0);
  };

  const handleAttributeSelection = (
    matchingVariant: ProductAPI.ConfigurableProductLinks,
    newFormValues: CartWishListFormData["attributes"]
  ) => {
    if (currentProductDetails.sku != matchingVariant.sku)
      fetchMatchingVariantDetails(
        matchingVariant,
        isUpdateCartItem ||
          isUpdateWishlistItem ||
          Object.keys(urlParams).length > 1
      );

    if (quantityEnabledAttribute) {
      const optionQuantities =
        newFormValues[Number(quantityEnabledAttribute)]?.qty;

      const hasAnyQuantity = optionQuantities
        ? hasValidQuantity(optionQuantities)
        : false;

      if (!hasAnyQuantity) {
        setPriceBreakdown(
          calculateProductPrices(
            currentProductDetails,
            baseProduct.configurableProductLinks,
            formatPrice
          )
        );
        return;
      }

      // Call the processing function in your component logic.
      const { updatedFormValues, selectedVariants, newProductIds } =
        processFormValues({
          newFormValues,
          attributes,
          quantityEnabledAttribute,
          configurableProductLinks: baseProduct.configurableProductLinks,
        });

      setValue(
        `attributes.${quantityEnabledAttribute}.productId`,
        newProductIds
      );

      // Now update state. Note that setMatchingVariants expects an array.
      setMatchingVariants((prev) => ({
        ...prev,
        ...selectedVariants,
      }));

      setFormValues(updatedFormValues);
    }
  };

  useEffect(() => {
    if (!quantityEnabledAttribute) return;

    const optionQuantities = formValues[Number(quantityEnabledAttribute)]?.qty;

    const hasAnyQuantity = optionQuantities
      ? hasValidQuantity(optionQuantities)
      : false;

    if (!hasAnyQuantity) {
      setPriceBreakdown(
        calculateProductPrices(
          currentProductDetails,
          baseProduct.configurableProductLinks,
          formatPrice
        )
      );
      return;
    }

    setPriceBreakdown(
      calculateFinalPrice(
        matchingVariants,
        quantityEnabledAttribute,
        formValues,
        isRFQEnabled
      )
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    matchingVariants,
    formValues,
    baseProduct.configurableProductLinks,
    quantityEnabledAttribute,
  ]);

  useEffect(() => {
    if (cartItemResponse && cartItemResponse.qty) {
      setValue("qty", cartItemResponse.qty ?? 1);
    }

    if (cartItemResponse && cartItemResponse.attributes.length) {
      const attributeOptionValues: { [key: string]: AttributeOptions } =
        cartItemResponse.attributes.reduce(
          (acc: { [key: string]: AttributeOptions }, attr) => {
            const productAttribute = attributes.find(
              (attribute) => attribute.id === attr.optionId?.toString()
            );
            if (productAttribute && attr.optionValue && attr.optionId) {
              acc[productAttribute.attributeCode] = {
                id: attr.optionValue.toString(),
                label: attr.label,
                optionId: attr.optionId.toString(),
                optionValue: attr.optionValue.toString(),
              };
            }
            return acc;
          },
          {}
        );
      setAttributeValues(attributeOptionValues);
    }

    if (cartItemResponse && cartItemResponse.options.length) {
      setCustomOptionsValues(cartItemResponse.options);
    }
  }, [cartItemResponse]);

  useEffect(() => {
    if (wishlistItemResponse && wishlistItemResponse.options) {
      setCustomOptionsValues(wishlistItemResponse.options);
    }
  }, [wishlistItemResponse]);

  useEffect(() => {
    if (Object.keys(urlParams).length && !cartItemId) {
      setValue("qty", Number(urlParams.qty));
      const attributeValuesObject = attributes.reduce((acc, attribute) => {
        const optionId = attribute.id;
        const selectedOptionId = urlParams[optionId];
        const selectedOption = selectedOptionId
          ? attribute.options.find((option) => option.id === selectedOptionId)
          : null;

        if (selectedOption) {
          acc[attribute.attributeCode] = {
            id: selectedOptionId,
            label: attribute.label,
            optionId: optionId.toString(),
            optionValue: selectedOptionId,
          };
        }
        return acc;
      }, {} as { [key: string]: AttributeOptions });
      setAttributeValues(attributeValuesObject);
    }
  }, [cartItemId, urlParams, setValue, setAttributeValues]);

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
            quantityEnabledAttribute
          ),
          reset,
          isUpdateWishlistItem
        );

        setPriceBreakdown(
          calculateProductPrices(
            currentProductDetails,
            baseProduct.configurableProductLinks,
            formatPrice
          )
        );
        setAttributeValues({});
        setCustomOptionsValues([]);
        attributesSelectorRef.current?.resetSelectedValues();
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
      baseProduct.configurableProductLinks,
      currentProductDetails,
      matchingVariants,
      quantityEnabledAttribute,
      isUpdateWishlistItem,
      setValidateCartQuantity,
      setPriceBreakdown,
      calculateProductPrices,
      formatPrice,
    ]
  );

  const handleUpdateWishlistItemAction = useCallback(
    async (data: CartWishListFormData, reset: () => void): Promise<boolean> => {
      try {
        setIsWishlistSubmitting(true);
        await updateItemToWishlist(
          {
            wishlistItemId,
            sku: baseProduct.sku,
            ...data,
          },
          reset
        );

        setAttributeValues({});
        setCustomOptionsValues([]);
        setPriceBreakdown(
          calculateProductPrices(
            currentProductDetails,
            baseProduct.configurableProductLinks,
            formatPrice
          )
        );
        attributesSelectorRef.current?.resetSelectedValues();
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
      baseProduct.configurableProductLinks,
      setPriceBreakdown,
      calculateProductPrices,
      currentProductDetails,
      formatPrice,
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

        setAttributeValues({});
        setCustomOptionsValues([]);
        setPriceBreakdown(
          calculateProductPrices(
            currentProductDetails,
            baseProduct.configurableProductLinks,
            formatPrice
          )
        );
        attributesSelectorRef.current?.resetSelectedValues();
        return true;
      } catch {
        return false;
      }
    },
    [
      handleUpdateCartItem,
      baseProduct.sku,
      baseProduct.id,
      baseProduct.configurableProductLinks,
      cartItemId,
      setPriceBreakdown,
      calculateProductPrices,
      currentProductDetails,
      formatPrice,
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
          {
            sku: baseProduct.sku,
            ...data,
          },
          isUpdateCartItem,
          reset
        );

        setAttributeValues({});
        setCustomOptionsValues([]);
        setPriceBreakdown(
          calculateProductPrices(
            currentProductDetails,
            baseProduct.configurableProductLinks,
            formatPrice
          )
        );
        attributesSelectorRef.current?.resetSelectedValues();
        setIsWishlistSubmitting(false);
        return true;
      } catch {
        return false;
      }
    },
    [
      handleAddToWishlist,
      baseProduct.sku,
      baseProduct.configurableProductLinks,
      setPriceBreakdown,
      calculateProductPrices,
      currentProductDetails,
      formatPrice,
      isUpdateCartItem,
    ]
  );

  const quantity = form.methods.watch("qty");
  const onQuantityChange = (newQuantity: number) => {
    setValidateCartQuantity(false);
    form.methods.setValue("qty", newQuantity);
  };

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
      return;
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
          quantityEnabledAttribute,
          isRFQEnabled
        ),
        reset,
        isUpdateWishlistItem
      );
    },
    [
      baseProduct.id,
      baseProduct.sku,
      currentProductDetails.basePrice,
      currentProductDetails.discountedPrice,
      currentProductDetails.id,
      handleAddToQuote,
      isRFQEnabled,
      isUpdateWishlistItem,
      matchingVariants,
      prepareAddToCartPayload,
      quantityEnabledAttribute,
    ]
  );

  const handleButtonClick = useCallback(
    (
      event:
        | React.MouseEvent<HTMLButtonElement>
        | React.FormEvent<HTMLButtonElement>,
      action: SubmissionMode
    ) => {
      if (action === "designIt") {
        form.handleSubmit(
          "designIt",
          designItButtonHandler
        )(event as React.FormEvent<HTMLButtonElement>);
      } else if (action == "cart") {
        form.handleSubmit(
          "cart",
          isUpdateCartItem ? handleUpdateCartItemAction : handleAddToCartAction
        )(event as React.FormEvent<HTMLButtonElement>);
      } else if (action == "wishlist") {
        form.handleSubmit(
          "cart",
          isUpdateWishlistItem
            ? handleUpdateWishlistItemAction
            : handleAddToWishlistAction
        )(event as React.FormEvent<HTMLButtonElement>);
      } else if (action === "quote") {
        form.handleSubmit(
          "quote",
          handleQuoteClick
        )(event as React.FormEvent<HTMLButtonElement>);
      }
    },
    [
      form,
      isUpdateCartItem,
      isUpdateWishlistItem,
      handleAddToCartAction,
      handleUpdateCartItemAction,
      handleAddToWishlistAction,
      handleUpdateWishlistItemAction,
      designItButtonHandler,
      handleQuoteClick,
    ]
  );

  return (
    <FormProvider {...methods}>
      <form>
        {baseProduct.attributes && (
          <AttributeSelector
            ref={attributesSelectorRef}
            defaultValues={attributeValues}
            attributes={attributes}
            unavailableVariants={baseProduct.unavailableVariants ?? {}}
            handleVariantSelection={handleAttributeSelection}
            qtyEnabledAttribute={quantityEnabledAttribute}
            localization={productConfigurationLocalization}
            configurableProductLinks={baseProduct.configurableProductLinks}
            customerGroupId={customerGroupId}
            currentLocale={currentLocale}
            currentCurrency={currentCurrency()}
            isRFQEnabled={isRFQEnabled}
            displayPrice={taxPriceDisplaySettings.productCatalog}
          />
        )}
        <CustomOptions
          options={baseProduct.options ?? []}
          defaultValues={customOptionsValues}
          customOptionsLocalization={{
            chooseFile: localization.general.chooseFile,
            cancel: localization.general.cancel,
            delete: localization.cart.delete,
            change: localization.general.change,
          }}
          formatPrice={formatPrice}
        />
        {printingMethodLocations.length > 0 && (
          <PrintingMethods
            ImageComponent={Image}
            RFQEnabled={isRFQEnabled}
            printingMethodLocations={printingMethodLocations}
            localization={{
              printingMethods: productConfigurationLocalization.printingMethods,
              printLocation: productConfigurationLocalization.printLocation,
              printingMethod: productConfigurationLocalization.printingMethod,
              upload: productConfigurationLocalization.upload,
              price: productConfigurationLocalization.price,
              removeImage: productConfigurationLocalization.removeImage,
              selectPlaceholder: localization.placeholders.selectPlaceholder,
              allowedFiles: productConfigurationLocalization.allowedFiles,
            }}
            customerGroupId={customerGroupId}
            currentLocale={currentLocale}
            currentCurrency={currentCurrency()}
            printingMethod={selectedPrintingMethod}
          />
        )}
        {printingMethodLocations.length === 0 &&
          formState.errors.printingMethod && (
            <p className="text-error">
              {formState.errors.printingMethod.message}
            </p>
          )}
        <ProductDetailActions
          quantityEnabledAttribute={quantityEnabledAttribute}
          baseProduct={baseProduct}
          quantity={quantity}
          onQuantityChange={onQuantityChange}
          handleButtonClick={handleButtonClick}
          isUpdateCartItem={isUpdateCartItem}
          setValidateCartQuantity={setValidateCartQuantity}
          isUpdateWishlistItem={isUpdateWishlistItem}
          isAddToCartLoading={isAddToCartLoading}
          isAddToWishlistEnabled={isAddToWishlistEnabled(
            baseProduct,
            isRFQEnabled,
            quantityEnabledAttribute
          )}
          isWishlistSubmitting={isWishlistSubmitting}
          isAddToQuoteLoading={isAddToQuoteLoading}
          isRFQEnabled={isRFQEnabled}
          validateCartQuantity={validateCartQuantity}
        />
      </form>
    </FormProvider>
  );
};

export default ProductDetailConfiguration;
