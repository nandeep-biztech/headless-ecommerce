import { FormProvider } from "react-hook-form";
import { useCartWishlistForm } from "../CartForm";
import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { CartAPI, ProductAPI, WishlistAPI } from "headless-api-wrapper-types";
import { useProductDetail } from "@/hooks/useProductDetail";
import { AttributeSelector } from "../ProductDetail/ProductDetailConfigurations";
import { useRef } from "react";
import { CartWishListFormData } from "../CartForm";
import {
  AttributeOptions,
  CustomOptions,
  PrintingMethods,
} from "headless-ui-components/ProductDetails";
import { productDetailLocalization } from "../ProductDetail/DetailLocalization";
import { useLocalization } from "@/contexts/LocalizationContext";
import Image from "next/image";
import ProductDetailActions from "./ProductDetailActions";

interface Props {
  baseProduct: ProductAPI.ProductDetailsResult;
  currentProductDetails: ProductAPI.ProductDetailsResult;
  getSelectedPrintingMethod: (
    product: ProductAPI.ProductDetailsResult
  ) => "standard_printing" | "location_wise_printing" | null;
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
      basePrice: string;
      basePriceExclTax: string;
      discountedPrice: string;
      discountedPriceExclTax: string;
    }>
  >;
  calculateProductPrices: (
    product: ProductAPI.ProductDetailsResult,
    configurableProductLinks: ProductAPI.ConfigurableProductLinks[],
    formatPrice: (price: number) => string
  ) => {
    basePrice: string;
    basePriceExclTax: string;
    discountedPrice: string;
    discountedPriceExclTax: string;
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
    matchingVariant: ProductAPI.ConfigurableProductLinks
  ) => Promise<void>;
  handleAddToWishlist: (
    payload: Omit<WishlistAPI.AddToWishlistRequest, "storeId">,
    isFromDetail?: boolean,
    reset?: () => void
  ) => Promise<boolean>;
  handleAddToCart: (
    data: Omit<CartAPI.AddToCartRequest, "storeId" | "cartId">,
    reset: () => void
  ) => Promise<boolean>;
  handleUpdateCartItem: (
    data: Omit<CartAPI.CartItemUpdateRequest, "storeId" | "cartId">,
    reset: () => void
  ) => Promise<void>;
  isAddToCartLoading: boolean;
  prepareAddToCartPayload: (
    cartFormData: CartWishListFormData,
    configurableProduct: { sku: string; id: string },
    qtyEnabledAttribute?: string
  ) => Omit<CartAPI.AddToCartRequest, "cartId">;
  cartItemResponse?: CartAPI.CartItemEditResponse["data"];
  wishlistItemResponse?: WishlistAPI.WishlistOptionsResponse["data"] | null;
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
}: Props) => {
  const searchParams = useSearchParams();
  const { taxPriceDisplaySettings } = useProductDetail();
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

  const wishlistItemId = useMemo(
    () => Number(searchParams.get("wishlist_item_id")) ?? 0,
    [searchParams]
  );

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
    false, // TODO: baseProduct.rfqEnable
    selectedPrintingMethod,
    quantityEnabledAttribute
  );
  const { methods } = form;
  const { setValue } = methods;

  const hasValidQuantity = (optionQuantities: Record<string, number>) => {
    return Object.values(optionQuantities || {}).some((qty) => qty > 0);
  };

  const handleAttributeSelection = (
    matchingVariant: ProductAPI.ConfigurableProductLinks,
    newFormValues: CartWishListFormData["attributes"]
  ) => {
    fetchMatchingVariantDetails(matchingVariant);
    setFormValues(newFormValues);

    if (quantityEnabledAttribute) {
      const optionQuantities =
        newFormValues[Number(quantityEnabledAttribute)]?.qty;

      const hasAnyQuantity = optionQuantities
        ? hasValidQuantity(optionQuantities)
        : false;

      if (!hasAnyQuantity) {
        setMatchingVariants([]); // clear matching variants
        return;
      }

      setMatchingVariants((prev) => ({
        ...prev,
        [matchingVariant.productId]: matchingVariant,
      }));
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
        false // TODO: baseProduct.rfqEnable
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
              (attribute) => attribute.id === attr.optionId.toString()
            );
            if (productAttribute) {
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

  const handleAddToCartAction = async (
    data: Omit<CartAPI.AddToCartRequest, "storeId" | "cartId">,
    reset: () => void
  ): Promise<boolean> => {
    try {
      await handleAddToCart(data, reset);
      setAttributeValues({});
      setCustomOptionsValues([]);
      attributesSelectorRef.current?.resetSelectedValues();
      return true;
    } catch {
      return false;
    }
  };

  const handleAddToWishlistAction = async (
    payload: Omit<WishlistAPI.AddToWishlistRequest, "storeId">,
    isFromDetail?: boolean,
    reset?: () => void
  ): Promise<boolean> => {
    try {
      await handleAddToWishlist(payload, isFromDetail, reset);
      setAttributeValues({});
      setCustomOptionsValues([]);
      attributesSelectorRef.current?.resetSelectedValues();
      return true;
    } catch {
      return false;
    }
  };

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
            isRFQEnabled={false} // TODO: baseProduct.rfqEnable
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
        />
        {printingMethodLocations.length > 0 && (
          <PrintingMethods
            ImageComponent={Image}
            RFQEnabled={false} // TODO: product.rfqEnable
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
        <ProductDetailActions
          quantityEnabledAttribute={quantityEnabledAttribute}
          form={form}
          baseProduct={baseProduct}
          currentProductDetails={currentProductDetails}
          cartItemId={cartItemId}
          handleAddToWishlist={handleAddToWishlistAction}
          handleAddToCart={handleAddToCartAction}
          handleUpdateCartItem={handleUpdateCartItem}
          isAddToCartLoading={isAddToCartLoading}
          prepareAddToCartPayload={prepareAddToCartPayload}
          isUpdateCartItem={Boolean(
            cartItemResponse && Object.keys(cartItemResponse).length
          )}
        />
      </form>
    </FormProvider>
  );
};

export default ProductDetailConfiguration;
