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
  PrintingMethodFormData,
  SelectedPrintingMethod,
  SubmissionMode,
  useCartWishlistForm,
} from "headless-ui-components/Cart/CartForm";
import { useSetting } from "@/contexts/SettingContext";
import { useProductPriceCalculation } from "@/hooks/useProductPriceCalculation";
import { ProductFormattedPrices } from "./ProductDetail.types";
import { useProductDetailActions } from "@/hooks/useProductDetailActions";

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
    React.SetStateAction<ProductFormattedPrices>
  >;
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
  ) => Promise<boolean>;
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
      savedTierRulePercentage?: number | null
    ) => number,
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
  quantity: number;
  setQuantity: Dispatch<SetStateAction<number>>;
  setCartItemResponse: Dispatch<
    SetStateAction<CartAPI.CartItemEditResponse["data"] | null | undefined>
  >;
  setWishlistItemResponse: Dispatch<
    SetStateAction<
      WishlistAPI.WishlistOptionsResponse["data"] | null | undefined
    >
  >;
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
  setCartItemResponse,
  setWishlistItemResponse,
}: Props) => {
  const searchParams = useSearchParams();
  const { desigerSettings } = useSetting();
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
  const [customOptionsValues, setCustomOptionsValues] = useState(
    [] as CartAPI.CartItemOptions[]
  );
  const [attributeValues, setAttributeValues] = useState(
    {} as { [key: string]: AttributeOptions }
  );
  const [variantPrices, setVariantPrices] = useState<
    Record<string, ProductFormattedPrices>
  >({});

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

  const isRFQEnabled = desigerSettings.rfqEnable && baseProduct.rfqEnable;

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

  const {
    formatPrice,
    getFormattedProductPrices,
    calculateProductPrice,
    getProductPrices,
    applyCustomOptionPrice,
    calculateProductPriceForCQD,
    getPriceByQtyAndAttributes,
    getApplicableTierPriceRule,
  } = useProductPriceCalculation(
    baseProduct,
    currentProductDetails,
    customerGroupId,
    currentCurrency(),
    currentLocale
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
  const { setValue, getValues } = methods;
  setValue("qty", quantity);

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
        setPriceBreakdown(getFormattedProductPrices(getProductPrices()));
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

      setAttributeFormValues(updatedFormValues);
    }
  };

  useEffect(() => {
    if (
      !cartItemResponse &&
      !wishlistItemResponse &&
      (!Object.keys(urlParams).length || cartItemId)
    )
      return;

    // ✅ Handle Cart Item Response
    if (cartItemResponse) {
      if (cartItemResponse.attributes.length) {
        const attributeOptionValues = Object.fromEntries(
          cartItemResponse.attributes
            .map((attr) => {
              const productAttribute = attributes.find(
                (attribute) => attribute.id === attr.optionId?.toString()
              );
              return productAttribute && attr.optionValue && attr.optionId
                ? ([
                    productAttribute.attributeCode,
                    {
                      id: attr.optionValue.toString(),
                      label: attr.label,
                      optionId: attr.optionId.toString(),
                      optionValue: attr.optionValue.toString(),
                    },
                  ] as [string, AttributeOptions])
                : null;
            })
            .filter(
              (entry): entry is [string, AttributeOptions] => entry !== null
            )
        );
        setAttributeValues(attributeOptionValues);
      }

      if (cartItemResponse.options.length) {
        setCustomOptionsValues(cartItemResponse.options);
      }
    }

    // ✅ Handle Wishlist Item Response
    if (wishlistItemResponse?.options) {
      setCustomOptionsValues(wishlistItemResponse.options);
    }

    // ✅ Handle URL Params
    if (Object.keys(urlParams).length && !cartItemId) {
      const attributeValuesObject = Object.fromEntries(
        attributes
          .map((attribute) => {
            const selectedOptionId = urlParams[attribute.id];
            const selectedOption = selectedOptionId
              ? attribute.options.find(
                  (option) => option.id === selectedOptionId
                )
              : null;

            return selectedOption
              ? ([
                  attribute.attributeCode,
                  {
                    id: selectedOptionId,
                    label: attribute.label,
                    optionId: attribute.id.toString(),
                    optionValue: selectedOptionId,
                  },
                ] as [string, AttributeOptions])
              : null;
          })
          .filter(
            (entry): entry is [string, AttributeOptions] => entry !== null
          )
      );
      setAttributeValues(attributeValuesObject);
    }
  }, [
    cartItemResponse,
    wishlistItemResponse,
    urlParams,
    cartItemId,
    setValue,
    setAttributeValues,
    attributes,
  ]);

  const {
    handleAddToCartAction,
    handleUpdateCartItemAction,
    handleAddToWishlistAction,
    handleUpdateWishlistItemAction,
    designItButtonHandler,
    handleQuoteClick,
    attributesSelectorRef,
    isWishlistSubmitting,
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
    getPriceByQtyAndAttributes,
    applyCustomOptionPrice,
    applicableTierPriceRule,
    setAttributeFormValues,
    setCustomOptionFormValues,
    setPrintingMethodFormValues,
    setCartItemResponse,
    setWishlistItemResponse,
    setQuantity,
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

  const handleCustomOptionChange = (
    selectedCustomOptionValues: Record<string, CartAPI.AddToCartOption>
  ) => {
    setCustomOptionFormValues(Object.values(selectedCustomOptionValues));
  };

  const handlePrintingMethodChange = (
    selectedPrintingMethods: PrintingMethodFormData[]
  ) => {
    setPrintingMethodFormValues(selectedPrintingMethods);
  };

  useEffect(() => {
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
      setPriceBreakdown(
        calculateProductPrice(
          mergedCustomOptionFormValues,
          quantity,
          printingMethodFormValues
        )
      );
    }

    if (quantityEnabledAttribute && attributeFormValues.length !== 0) {
      const { variantPrices, productPrices } = calculateProductPriceForCQD(
        mergedCustomOptionFormValues,
        printingMethodFormValues,
        attributeFormValues,
        matchingVariants,
        quantityEnabledAttribute
      );
      setVariantPrices(variantPrices);
      setPriceBreakdown(productPrices);
    }
  }, [
    calculateProductPrice,
    customOptionFormValues,
    setPriceBreakdown,
    quantity,
    printingMethodFormValues,
    attributeFormValues,
    quantityEnabledAttribute,
    matchingVariants,
    isRFQEnabled,
    calculateProductPriceForCQD,
    getValues,
  ]);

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
            configurableProductLinks={baseProduct.configurableProductLinks}
            displayPrice={taxPriceDisplaySettings.productCatalog}
            formatPrice={formatPrice}
            variantPrices={variantPrices}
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
          applicableTierPriceRule={applicableTierPriceRule}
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
            printingMethod={selectedPrintingMethod}
            onPrintingMethodChange={handlePrintingMethodChange}
            formatPrice={formatPrice}
          />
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
