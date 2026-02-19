import { FormProvider } from "react-hook-form";
import {
  useMemo,
  useState,
  useEffect,
  useCallback,
  useRef,
  Dispatch,
  SetStateAction,
} from "react";
import { useSearchParams } from "next/navigation";
import {
  CanvasResizingOptionFormData,
  CartAPI,
  CartWishListFormData,
  PrintingMethodFormData,
  ProductAPI,
  QuoteAPI,
  SelectedPrintingMethod,
  SubmissionMode,
  WishlistAPI,
} from "headless-api-wrapper-types";
import {
  ProcessParams,
  ProcessResult,
  useProductDetail,
} from "@/hooks/useProductDetail";
import {
  AttributeOptions,
  AttributeSelector,
  ProductDetailActions,
  CustomOptions,
} from "headless-ui-components/ProductDetails";
import { productDetailLocalization } from "../ProductDetail/DetailLocalization";
import { useLocalization } from "@/contexts/LocalizationContext";
import { useSetting } from "@/contexts/SettingContext";
import { useProductPriceCalculation } from "@/hooks/useProductPriceCalculation";
import { ProductFormattedPrices } from "./ProductDetail.types";
import { useProductDetailActions } from "@/hooks/useProductDetailActions";
import { useCartWishlistExtensionForm } from "headless-ui-components/Cart/CartForm";
import { FormBasedButton } from "headless-form-based";
import { AddToQuoteButton } from "headless-rfq/Quote";
import {
  CanvasResizingOptions,
  createCanvasFormExtension,
} from "headless-canvas-resize";
import {
  createPrintingFormExtension,
  PrintingMethods,
} from "headless-printing-method";
import SizeChartModal from "./SizeChartModal";

interface Props {
  baseProduct: ProductAPI.ProductDetailsResult & { enableFormBased?: boolean };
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
    React.SetStateAction<ProductFormattedPrices>
  >;
  priceBreakdown: ProductFormattedPrices;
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
    data: Omit<CartAPI.CartItemUpdateRequest, "storeId" | "cartId">
  ) => Promise<CartAPI.CartItemUpdateResponse | boolean>;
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
  ) => Omit<CartAPI.AddToCartRequest, "cartId" | "storeId">;
  cartItemResponse?: CartAPI.CartItemEditResponse["data"];
  wishlistItemResponse?: WishlistAPI.WishlistOptionsResponse["data"] | null;
  updateItemToWishlist: (
    payload: Omit<
      WishlistAPI.UpdateWishlistItemRequest,
      "storeId" | "currencyCode"
    >
  ) => Promise<WishlistAPI.UpdateWishlistItemResponse | boolean>;
  handleAddToQuote: (
    data: Omit<QuoteAPI.QuoteItemAddRequest, "storeId" | "quoteId">,
    reset: () => void,
    isUpdateQuoteItem: boolean,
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
  quantity: number;
  setQuantity: Dispatch<SetStateAction<number>>;
  setCustomOptionsValues: Dispatch<SetStateAction<CartAPI.CartItemOptions[]>>;
  setAttributeValues: Dispatch<
    SetStateAction<{
      [key: string]: AttributeOptions;
    }>
  >;
  attributeValues: {
    [key: string]: AttributeOptions;
  };
  customOptionsValues: CartAPI.CartItemOptions[];
  quoteItemResponse: QuoteAPI.QuoteItemEditResult | null | undefined;
  printingMethodValues: QuoteAPI.QuoteItemEditResult["locations"];
  className?: string;
  handleReplaceMainGalleryImagesChange: (
    images: ProductAPI.MageworxImage[]
  ) => void;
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
  priceBreakdown,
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
  quantity,
  setQuantity,
  setCustomOptionsValues,
  setAttributeValues,
  attributeValues,
  customOptionsValues,
  quoteItemResponse,
  printingMethodValues,
  className,
  handleReplaceMainGalleryImagesChange,
}: Props) => {
  const searchParams = useSearchParams();
  const { designerSettings } = useSetting();
  const { taxPriceDisplaySettings, isAddToWishlistEnabled } =
    useProductDetail();
  const [matchingVariants, setMatchingVariants] = useState<
    ProductAPI.ConfigurableProductLinks[]
  >([]);
  const [attributeFormValues, setAttributeFormValues] = useState<
    CartWishListFormData["attributes"]
  >([]);
  const [customOptionFormValues, setCustomOptionFormValues] = useState<
    CartAPI.AddToCartOption[]
  >([]);
  const [printingMethodFormValues, setPrintingMethodFormValues] = useState<
    PrintingMethodFormData[]
  >([]);
  const [canvasResizingOptionFormValues, setCanvasResizingOptionFormValues] =
    useState<CanvasResizingOptionFormData>({} as CanvasResizingOptionFormData);
  const [variantPrices, setVariantPrices] = useState<
    Record<string, ProductFormattedPrices>
  >({});
  const [submissionMode, setSubmissionMode] = useState<SubmissionMode>("cart");
  const [isSizeChartOpen, setIsSizeChartOpen] = useState(false);

  const { localization } = useLocalization();
  const productConfigurationLocalization =
    productDetailLocalization(localization);

  const cartItemId = useMemo(
    () => searchParams.get("cart_item_id") ?? "",
    [searchParams]
  );

  const quoteItemId = useMemo(
    () => Number(searchParams.get("quote_item_id")) ?? 0,
    [searchParams]
  );

  const formBasedOption = cartItemResponse?.attributes?.find(
    (attr: CartAPI.ItemAttribute) =>
      attr.isFormBased === true && attr.code === "product_design"
  );

  const isUpdateCartItem = Boolean(
    cartItemResponse && Object.keys(cartItemResponse).length && !formBasedOption
  );

  const isUpdateQuoteItem = Boolean(
    quoteItemResponse && Object.keys(quoteItemResponse).length
  );

  const wishlistItemId = useMemo(
    () => Number(searchParams.get("wishlist_item_id")) ?? 0,
    [searchParams]
  );

  const isUpdateWishlistItem = Boolean(
    wishlistItemResponse && Object.keys(wishlistItemResponse).length
  );

  const isRFQEnabled = designerSettings.rfqEnable && baseProduct.rfqEnable;

  const isPrintingMethodEnabled = Boolean(baseProduct.standardPrintingMethods || baseProduct.locationWisePrintingMethods);
  const hasQtyDrivenCustomOptions = Boolean(baseProduct.quantityOptions && Object.keys(baseProduct.quantityOptions).length > 0);

  const quantityOptions = baseProduct.quantityOptions?.options ?? [];

  const quantityLabel = baseProduct.quantityOptions?.title ?? localization.cart.quantity;

  const isFormBasedEnabled = baseProduct?.enableFormBased ?? false;

  const isUpdateFormBasedItem = Boolean(
    cartItemResponse &&
    Object.keys(cartItemResponse).length &&
    isFormBasedEnabled &&
    formBasedOption
  );

  const isPdEnable =
    designerSettings.isPdEnable && baseProduct.isPdEnable && !isRFQEnabled;

  const isCanvasResizingOptionEnabled = Boolean(
    baseProduct.canvasResizingOptions &&
    Object.keys(baseProduct.canvasResizingOptions).length
  );

  const quantityEnabledAttribute =
    cartItemId || wishlistItemId || quoteItemId
      ? undefined
      : baseProduct.qtyEnabledAttribute;
  const selectedPrintingMethod = getSelectedPrintingMethod(baseProduct);
  const printingMethodLocations = getPrintingMethods(currentProductDetails);
  const attributes = useMemo(() => {
    return processAttributes(
      baseProduct.attributes ?? [],
      quantityEnabledAttribute
    );
  }, [baseProduct.attributes, quantityEnabledAttribute, processAttributes]);

  const {
    formatPrice,
    getFormattedProductPrices,
    calculateProductPrice,
    getProductPrices,
    applyCustomOptionPrice,
    calculateProductPriceForCQD,
    getPriceByQtyAndAttributes,
    getApplicableTierPriceRule,
    getCustomOptionTierPrices,
    getCustomOptionTierPriceStringsForValue,
  } = useProductPriceCalculation(
    baseProduct,
    currentProductDetails,
    customerGroupId,
    currentCurrency(),
    currentLocale,
    quantityEnabledAttribute
  );

  const additionalInfo = baseProduct.additionalInformation;
  const sizeChart = Array.isArray(additionalInfo)
    ? additionalInfo.find((info: ProductAPI.AdditionalInformation) => info.key === "Size Chart")
    : null;

  const calculatePricePerCustomOption = useCallback(
    (
      enteredQty: number,
      tierPrices: ProductAPI.CustomOptionTierPrice[],
      basePrice: number,
      basePriceExclTax: number,
      mageworxOptionTypePrice?: Array<{
        storeId: string;
        priceType: string;
        price: number;
      }>
    ): {
      price: number;
      priceExclTax: number;
      savedPercentage: number | null;
    } => {
      return getCustomOptionTierPrices(
        enteredQty,
        attributeFormValues,
        tierPrices,
        basePrice,
        basePriceExclTax,
        mageworxOptionTypePrice
      );
    },
    [attributeFormValues]
  );

  const applicableTierPriceRule = useMemo(
    () =>
      getApplicableTierPriceRule(
        quantity,
        currentProductDetails.tierPrices,
        currentProductDetails.basePrice
      ),
    [
      getApplicableTierPriceRule,
      quantity,
      currentProductDetails.tierPrices,
      currentProductDetails.basePrice,
    ]
  );
  const isValidatePrintingMethods =
    selectedPrintingMethod !== null &&
    (submissionMode === "designIt" || submissionMode === "quote");

  const printingMethodExtension = createPrintingFormExtension(
    printingMethodLocations,
    isValidatePrintingMethods,
    isRFQEnabled,
    productConfigurationLocalization,
    selectedPrintingMethod
  );

  const extensions = [];
  extensions.push(printingMethodExtension);
  if (isCanvasResizingOptionEnabled) {
    const canvasExtension = createCanvasFormExtension(
      productConfigurationLocalization
    );
    extensions.push(canvasExtension);
  }

  const form = useCartWishlistExtensionForm(
    baseProduct.options ?? [],
    baseProduct.attributes ?? [],
    baseProduct.configurableProductLinks,
    productConfigurationLocalization,
    submissionMode,
    setSubmissionMode,
    quantityEnabledAttribute,
    extensions
  );

  const { methods } = form;
  const { setValue, getValues } = methods;
  const prevQuantityRef = useRef(quantity);
  const isInitialMountRef = useRef(true);

  // Update form quantity value when quantity changes
  useEffect(() => {
    // Skip on initial mount to avoid updating during render
    if (isInitialMountRef.current) {
      isInitialMountRef.current = false;
      // Set initial value after mount
      requestAnimationFrame(() => {
        setValue("qty", quantity, {
          shouldValidate: false,
          shouldDirty: false,
        });
      });
      return;
    }

    if (prevQuantityRef.current !== quantity) {
      prevQuantityRef.current = quantity;
      setValue("qty", quantity, { shouldValidate: false, shouldDirty: false });
    }
  }, [quantity, setValue]);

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
        isUpdateCartItem || isUpdateWishlistItem || isUpdateQuoteItem
      );

    if (quantityEnabledAttribute) {
      const optionQuantities =
        newFormValues[Number(quantityEnabledAttribute)]?.qty;

      const hasAnyQuantity = optionQuantities
        ? hasValidQuantity(optionQuantities)
        : false;

      if (!hasAnyQuantity) {
        setPriceBreakdown(getFormattedProductPrices(getProductPrices()));
        return;
      }

      // Call the processing function in your component logic.
      const { updatedFormValues, selectedVariants } = processFormValues({
        newFormValues,
        attributes,
        quantityEnabledAttribute,
        configurableProductLinks: baseProduct.configurableProductLinks,
      });

      // Now update state. Note that setMatchingVariants expects an array.
      setMatchingVariants((prev) => ({
        ...prev,
        ...selectedVariants,
      }));

      setAttributeFormValues(updatedFormValues);
    }
  };

  const {
    handleAddToCartAction,
    handleUpdateCartItemAction,
    handleAddToWishlistAction,
    handleUpdateWishlistItemAction,
    designItButtonHandler,
    handleQuoteClick,
    attributesSelectorRef,
    isWishlistSubmitting,
    handleUpdateQuoteItemAction,
  } = useProductDetailActions({
    baseProduct,
    currentProductDetails,
    matchingVariants,
    quantityEnabledAttribute,
    isUpdateCartItem,
    isUpdateWishlistItem,
    isRFQEnabled,
    handleAddToCart,
    handleUpdateCartItem,
    isAddToCartLoading,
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
    setQuantity,
    getCustomOptionTierPrices,
    cartItemResponse,
  });

  const onQuantityChange = (newQuantity: number) => {
    setValidateCartQuantity(false);
    setValue("qty", newQuantity);
    setQuantity(newQuantity);
  };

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
          designItButtonHandler("designIt")
        )(event as React.FormEvent<HTMLButtonElement>);
      } else if (action == "cart") {
        form.handleSubmit(
          "cart",
          isUpdateCartItem ? handleUpdateCartItemAction : handleAddToCartAction
        )(event as React.FormEvent<HTMLButtonElement>);
      } else if (action == "wishlist") {
        form.handleSubmit(
          "wishlist",
          isUpdateWishlistItem
            ? handleUpdateWishlistItemAction
            : handleAddToWishlistAction
        )(event as React.FormEvent<HTMLButtonElement>);
      } else if (action === "quote") {
        form.handleSubmit(
          "quote",
          isUpdateQuoteItem ? handleUpdateQuoteItemAction : handleQuoteClick
        )(event as React.FormEvent<HTMLButtonElement>);
      } else if (action == "formBased") {
        form.handleSubmit(
          "formBased",
          designItButtonHandler("formBased")
        )(event as React.FormEvent<HTMLButtonElement>);
      }
    },
    [
      form,
      isUpdateCartItem,
      isUpdateQuoteItem,
      isUpdateWishlistItem,
      handleAddToCartAction,
      handleUpdateCartItemAction,
      handleAddToWishlistAction,
      handleUpdateWishlistItemAction,
      designItButtonHandler,
      handleQuoteClick,
    ]
  );

  const handleCustomOptionChange = useCallback(
    (selectedCustomOptionValues: Record<string, CartAPI.AddToCartOption>) => {
      // Always defer state update to ensure it happens after render phase
      // This prevents "Cannot update component during render" errors
      Promise.resolve().then(() => {
        setCustomOptionFormValues(Object.values(selectedCustomOptionValues));
      });
    },
    []
  );

  const handlePrintingMethodChange = useCallback(
    (selectedPrintingMethods: PrintingMethodFormData[]) => {
      setPrintingMethodFormValues(selectedPrintingMethods);
    },
    []
  );

  const handleCanvasResizeOptionChange = useCallback(
    (canvasResizingOption: CanvasResizingOptionFormData) => {
      setCanvasResizingOptionFormValues(canvasResizingOption);
    },
    []
  );

  const isPriceCalculationMountedRef = useRef(false);

  useEffect(() => {
    // Skip on initial mount to avoid updating parent state during render
    if (!isPriceCalculationMountedRef.current) {
      isPriceCalculationMountedRef.current = true;
      // Defer initial price calculation to next tick
      requestAnimationFrame(() => {
        const mergedCustomOptionValues = [
          ...Object.values(getValues("options")),
          ...customOptionFormValues,
        ]
          .reduce((map, { optionId, optionValue }) => {
            map.set(optionId, { optionId, optionValue });
            return map;
          }, new Map())
          .values();

        const mergedCustomOptionFormValues: CartAPI.AddToCartOption[] =
          Array.from(mergedCustomOptionValues);

        if (!quantityEnabledAttribute || attributeFormValues.length === 0) {
          const newPriceBreakdown = calculateProductPrice(
            mergedCustomOptionFormValues,
            attributeFormValues,
            quantity,
            printingMethodFormValues,
            canvasResizingOptionFormValues
          );
          setPriceBreakdown(newPriceBreakdown);
        }

        if (quantityEnabledAttribute && attributeFormValues.length !== 0) {
          const { variantPrices, productPrices } = calculateProductPriceForCQD(
            mergedCustomOptionFormValues,
            printingMethodFormValues,
            attributeFormValues,
            canvasResizingOptionFormValues,
            matchingVariants,
            quantityEnabledAttribute
          );
          setVariantPrices(variantPrices);
          setPriceBreakdown(productPrices);
        }
      });
      return;
    }

    const mergedCustomOptionValues = [
      ...Object.values(getValues("options")),
      ...customOptionFormValues,
    ]
      .reduce((map, { optionId, optionValue }) => {
        map.set(optionId, { optionId, optionValue });
        return map;
      }, new Map())
      .values();

    const mergedCustomOptionFormValues: CartAPI.AddToCartOption[] = Array.from(
      mergedCustomOptionValues
    );

    if (!quantityEnabledAttribute || attributeFormValues.length === 0) {
      const newPriceBreakdown = calculateProductPrice(
        mergedCustomOptionFormValues,
        attributeFormValues,
        quantity,
        printingMethodFormValues,
        canvasResizingOptionFormValues
      );
      setPriceBreakdown(newPriceBreakdown);
    }

    if (quantityEnabledAttribute && attributeFormValues.length !== 0) {
      const { variantPrices, productPrices } = calculateProductPriceForCQD(
        mergedCustomOptionFormValues,
        printingMethodFormValues,
        attributeFormValues,
        canvasResizingOptionFormValues,
        matchingVariants,
        quantityEnabledAttribute
      );
      setVariantPrices(variantPrices);
      setPriceBreakdown(productPrices);
    }
  }, [
    calculateProductPrice,
    customOptionFormValues,
    quantity,
    attributeFormValues,
    printingMethodFormValues,
    quantityEnabledAttribute,
    matchingVariants,
    isRFQEnabled,
    calculateProductPriceForCQD,
    canvasResizingOptionFormValues,
    customOptionsValues,
  ]);

  return (
    <FormProvider {...methods}>
      <form className={className}>
        {baseProduct.attributes && (
          <AttributeSelector
            ref={attributesSelectorRef}
            defaultValues={attributeValues}
            attributes={attributes}
            unavailableVariants={baseProduct.unavailableVariants ?? {}}
            handleVariantSelection={handleAttributeSelection}
            qtyEnabledAttribute={quantityEnabledAttribute}
            configurableProductLinks={baseProduct.configurableProductLinks}
            displayPrice={taxPriceDisplaySettings.productCatalog}
            formatPrice={formatPrice}
            variantPrices={variantPrices}
            isRFQEnabled={isRFQEnabled}
            localization={{
              required: localization.general.required,
              maxLength: localization.general.maxLength,
              allowedFiles: localization.general.allowedFiles,
              invalidImageDimensions:
                localization.general.invalidImageDimensions,
              invalidImage: localization.general.invalidImage,
              invalidQuantityFormat:
                localization.messages.cart.invalidQuantityFormat,
              minimumQuantityToAddToCart:
                localization.messages.cart.minimumQuantityToAddToCart,
              printingRequired: localization.messages.cart.printingRequired,
              minRequired: localization.messages.cart.minRequired,
              maxAllowed: localization.messages.cart.maxAllowed,
              selectOptionToViewPrice:
                localization.messages.cart.selectOptionToViewPrice,
              minQuantityRequired:
                localization.messages.cart.minQuantityRequired,
              maxQuantityExceeded:
                localization.messages.cart.maxQuantityExceeded,
              stockAvailable: localization.messages.cart.stockAvailable,
              outOfStock: localization.products.outOfStock,
            }}
          />
        )}
        {sizeChart && (
          <div className="mb-4">
            <button
              type="button"
              onClick={() => setIsSizeChartOpen(true)}
              className="text-primary underline font-bold text-base flex items-center gap-2"
              aria-label={localization.general.viewSizeGuide}
              title={localization.general.viewSizeGuide}
            >
              {localization.general.viewSizeGuide}
            </button>

            <SizeChartModal
              isOpen={isSizeChartOpen}
              onClose={() => setIsSizeChartOpen(false)}
              content={sizeChart.value}
            />
          </div>
        )}
        {printingMethodLocations.length > 0 && (
          <PrintingMethods
            RFQEnabled={false}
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
              numberOfColors: productConfigurationLocalization.numberOfColors,
              size: productConfigurationLocalization.size,
              fileUploadError: productConfigurationLocalization.fileUploadError,
            }}
            printingMethod={selectedPrintingMethod}
            onPrintingMethodChange={handlePrintingMethodChange}
            formatPrice={formatPrice}
            defaultValues={printingMethodValues}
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
          handleCustomOptionChange={handleCustomOptionChange}
          applyCustomOptionPrice={applyCustomOptionPrice}
          getCustomOptionTierPrices={calculatePricePerCustomOption}
          applicableTierPriceRule={applicableTierPriceRule}
          onReplaceMainGalleryImagesChange={
            handleReplaceMainGalleryImagesChange
          }
          isRFQEnabled={isRFQEnabled}
          tierPriceLocalization={{
            buy: localization.products.buy,
            for: localization.products.for,
            eachAnd: localization.products.eachAnd,
            savePercentage: localization.products.savePercentage,
          }}
          getCustomOptionTierPriceStringsForValue={
            getCustomOptionTierPriceStringsForValue
          }
        />
        {isCanvasResizingOptionEnabled && (
          <CanvasResizingOptions
            canvasResizingOptions={baseProduct.canvasResizingOptions!}
            formatPrice={formatPrice}
            localization={{
              popularSizes: localization.products.popularSizes,
              customSize: localization.products.customSize,
              width: localization.products.width,
              height: localization.products.height,
              unit: localization.products.unit,
              pleaseSelect: localization.placeholders.selectPlaceholder,
              min: localization.products.min,
              max: localization.products.max,
            }}
            onChangeCanvasResizeOption={handleCanvasResizeOptionChange}
            applyCustomOptionPrice={applyCustomOptionPrice}
            getCustomOptionTierPrices={calculatePricePerCustomOption}
            applicableTierPriceRule={applicableTierPriceRule}
            isRFQEnabled={isRFQEnabled}
            getCustomOptionTierPriceStringsForValue={
              getCustomOptionTierPriceStringsForValue
            }
            tierPriceLocalization={{
              buy: localization.products.buy,
              for: localization.products.for,
              eachAnd: localization.products.eachAnd,
              savePercentage: localization.products.savePercentage,
            }}
          />
        )}
        <ProductDetailActions
          quantityEnabledAttribute={quantityEnabledAttribute}
          quantity={quantity}
          onQuantityChange={onQuantityChange}
          handleButtonClick={handleButtonClick}
          FormBasedButton={
            !isUpdateCartItem ? (
              <FormBasedButton
                isEnabled={isFormBasedEnabled}
                quantity={quantity}
                setValidateCartQuantity={setValidateCartQuantity}
                isLoading={isAddToCartLoading}
                handleButtonClick={handleButtonClick}
                isUpdateFormBasedItem={isUpdateFormBasedItem}
              />
            ) : (
              <></>
            )
          }
          AddToQuoteButton={
            isRFQEnabled && !isUpdateFormBasedItem ? (
              <AddToQuoteButton
                isEnabled={isRFQEnabled && !isUpdateFormBasedItem}
                isLoading={isAddToQuoteLoading}
                handleButtonClick={handleButtonClick}
                isUpdateQuoteItem={isUpdateQuoteItem}
              />
            ) : (
              <></>
            )
          }
          isUpdateCartItem={isUpdateCartItem}
          setValidateCartQuantity={setValidateCartQuantity}
          isUpdateWishlistItem={isUpdateWishlistItem}
          isAddToCartLoading={isAddToCartLoading}
          isAddToWishlistEnabled={isAddToWishlistEnabled(
            currentProductDetails,
            isRFQEnabled,
            Boolean(cartItemId || wishlistItemId),
            isCanvasResizingOptionEnabled,
            quantityEnabledAttribute
          )}
          isWishlistSubmitting={isWishlistSubmitting}
          isPdEnable={isPdEnable && !isFormBasedEnabled && !isUpdateCartItem}
          validateCartQuantity={validateCartQuantity}
          productConfigurationLocalization={productConfigurationLocalization}
          isAddToCartEnabled={
            !isRFQEnabled &&
            !isCanvasResizingOptionEnabled &&
            !isUpdateFormBasedItem
          }
          isPrintingMethodEnabled={isPrintingMethodEnabled}
          addToCartPrice={priceBreakdown?.discountedPrice ?? priceBreakdown?.basePrice}
          designItPrice={priceBreakdown?.designItDiscountedPrice ?? priceBreakdown?.designItBasePrice}
          hasQtyDrivenCustomOptions={hasQtyDrivenCustomOptions}
          quantityOptions={quantityOptions}
          quantityLabel={quantityLabel}
        />
      </form>
    </FormProvider>
  );
};

export default ProductDetailConfiguration;
