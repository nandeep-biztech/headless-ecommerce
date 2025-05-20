import { useCallback, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AlertType, useAlert } from "headless-ui-components/Utilities/Alert";
import Cookies from "js-cookie";
import { useSetting } from "@/contexts/SettingContext";
import { ProductAPI } from "headless-api-wrapper-types";
import { useLocalization } from "@/contexts/LocalizationContext";
import { productDetailLocalization } from "@/components/ProductDetail/DetailLocalization";
import {
  CartWishListFormData,
  SelectedPrintingMethod,
} from "headless-ui-components/Cart/CartForm";

export interface ProcessResult {
  updatedFormValues: CartWishListFormData["attributes"];
  selectedVariants: Record<string, ProductAPI.ConfigurableProductLinks>; // Expecting an array for setMatchingVariants
  newProductIds: Record<string, string>;
}

export interface ProcessParams {
  newFormValues: CartWishListFormData["attributes"];
  attributes: ProductAPI.ProductAttribute[];
  quantityEnabledAttribute?: string;
  configurableProductLinks: ProductAPI.ConfigurableProductLinks[];
}

export const useProductDetail = () => {
  const { localization } = useLocalization();
  const productConfigurationLocalization =
    productDetailLocalization(localization);
  const { alert, showAlert, clearAlert } = useAlert();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { currencySettings, taxPriceDisplaySettings } = useSetting();

  const handleAlertFromQuery = useCallback(() => {
    const alertType = searchParams.get("alert_type");
    const alertMessage = searchParams.get("alert_message");

    // Remove query parameters from the URL after processing
    const newSearchParams = new URLSearchParams(searchParams);
    newSearchParams.delete("alert_type");
    newSearchParams.delete("alert_message");
    router.replace(`?${newSearchParams.toString()}`);

    if (alertType && alertMessage) {
      showAlert(decodeURIComponent(alertMessage), alertType as AlertType);
    }
  }, [searchParams, showAlert, router]);

  useEffect(() => {
    handleAlertFromQuery();
  }, [handleAlertFromQuery]);

  const selectedCurrency = () => {
    const currentCurrency =
      Cookies.get("CURRENT_CURRENCY") ?? currencySettings.default;

    const foundCurrency = currencySettings.available.find(
      (currency) => currency.currencyName === currentCurrency
    );

    // Ensure selectedCurrency always has valid values
    return (
      foundCurrency ?? {
        currencyName: currencySettings.default,
        currencySymbol:
          currencySettings.available.find(
            (currency) => currency.currencyName === currencySettings.default
          )?.currencySymbol ?? "$", // Provide a default symbol
        currencyRate:
          currencySettings.available.find(
            (currency) => currency.currencyName === currencySettings.default
          )?.currencyRate ?? "1", // Provide a default rate
      }
    );
  };

  const calculateProductPrices = (
    product: ProductAPI.ProductDetailsResult,
    configurableProductLinks: ProductAPI.ConfigurableProductLinks[],
    formatPrice: (price: number) => string
  ) => {
    if (!configurableProductLinks.length) {
      // No configurable links available, use product's default prices
      return {
        basePrice: formatPrice(product.basePrice),
        basePriceExclTax: formatPrice(product.basePrice),
        discountedPrice:
          product.discountedPrice === 0
            ? null
            : formatPrice(product.discountedPrice),
        discountedPriceExclTax:
          product.discountedPrice === 0
            ? null
            : formatPrice(product.discountedPrice),
      };
    }

    // Find matching product details in configurable links
    const matchingLink = configurableProductLinks.find(
      (link) => link.productId === product.id.toString()
    );

    if (matchingLink) {
      return {
        basePrice: formatPrice(matchingLink.basePrice),
        basePriceExclTax: formatPrice(matchingLink.basePriceExclTax),
        discountedPrice: formatPrice(matchingLink.discountedPrice),
        discountedPriceExclTax: formatPrice(
          matchingLink.discountedPriceExclTax
        ),
      };
    }

    // If product isn't found, fallback to minimum prices
    const getMinPrice = (key: keyof ProductAPI.ConfigurableProductLinks) => {
      const validPrices = configurableProductLinks
        .map((link) => link[key])
        .filter(
          (value): value is number => typeof value === "number" && !isNaN(value)
        );

      return validPrices.length > 0
        ? formatPrice(Math.min(...validPrices))
        : null;
    };

    return {
      basePrice: getMinPrice("basePrice"),
      basePriceExclTax: getMinPrice("basePriceExclTax"),
      discountedPrice: getMinPrice("discountedPrice"),
      discountedPriceExclTax: getMinPrice("discountedPriceExclTax"),
    };
  };

  const getSelectedPrintingMethod = (
    product: ProductAPI.ProductDetailsResult
  ): SelectedPrintingMethod => {
    if (product.standardPrintingMethods) return "standard_printing";
    if (product.locationWisePrintingMethods) return "location_wise_printing";
    return null;
  };

  const getPrintingMethods = (
    product: ProductAPI.ProductDetailsResult
  ): ProductAPI.LocationWisePrintingMethod[] => {
    const method = getSelectedPrintingMethod(product);

    if (method === "location_wise_printing") {
      return product.locationWisePrintingMethods ?? [];
    }

    if (method === "standard_printing" && product?.standardPrintingMethods) {
      const { locations, printingMethods } = product.standardPrintingMethods;
      return locations.map((location) => ({
        designAreaId: location.designAreaId,
        thumbImage: location.thumbImage,
        locationName: location.locationName,
        printingMethods: printingMethods ?? [],
      }));
    }

    return [];
  };

  const isAddToWishlistEnabled = (
    product: ProductAPI.ProductDetailsResult,
    isRFQEnabled: boolean,
    qtyEnabledAttribute?: string
  ) => {
    return (
      !qtyEnabledAttribute &&
      !isRFQEnabled &&
      getSelectedPrintingMethod(product) === null
    );
  };

  const processAttributes = (
    attributes: ProductAPI.ProductAttribute[],
    qtyEnabledAttribute?: string
  ) => {
    return attributes
      .map((attr) => ({
        ...attr,
        attributeCode: attr.attributeCode.replace(/_([a-z])/g, (_, char) =>
          char.toUpperCase()
        ),
      }))
      .sort((a, b) =>
        b.id === qtyEnabledAttribute ? -1 : a.id === qtyEnabledAttribute ? 1 : 0
      );
  };

  const hasValidQuantity = (optionQuantities: Record<string, number>) => {
    return Object.values(optionQuantities || {}).some((qty) => qty > 0);
  };

  const getRatingConfig = ({ isReadonly = false, initialRating = 0 } = {}) => ({
    emptySymbol: "fa-solid fa-star text-[#CCCCCC] text-sm me-0.5",
    fullSymbol: "fa-solid fa-star text-[#F5BF0F] text-sm me-0.5",
    fractions: isReadonly ? 0.1 : 1,
    ...(isReadonly && { readonly: true, initialRating }),
  });

  const stockStatusClass = (stockStatus: boolean, getType: string) => {
    const statusClass = stockStatus ? "bg-green-600" : "bg-error";
    const stockStatusText = stockStatus
      ? productConfigurationLocalization.inStock
      : productConfigurationLocalization.outOfStock;
    return getType == "class" ? statusClass : stockStatusText;
  };

  const stockConfigureClasses = (product: ProductAPI.ProductDetailsResult) => {
    return {
      divClass: "",
      pClass: `${stockStatusClass(
        product?.stock ?? true,
        "class"
      )} text-white text-[12px] font-semibold inline-block px-3 py-1 rounded-full`,
    };
  };

  const processFormValues = ({
    newFormValues,
    attributes,
    quantityEnabledAttribute,
    configurableProductLinks,
  }: ProcessParams): ProcessResult => {
    // Convert newFormValues into an array.
    const formValuesArray: CartWishListFormData["attributes"] =
      Object.values(newFormValues);

    // Find the form value that drives quantity.
    const qtyDrivenAttr = formValuesArray.find(
      (attr) => attr.optionId === quantityEnabledAttribute
    );
    // Find the corresponding attribute for quantity.
    const qtyDrivenAttribute = attributes.find(
      (attr) => attr.id === quantityEnabledAttribute
    );

    // If no quantity-driven attribute found, return defaults.
    if (!qtyDrivenAttribute) {
      return {
        updatedFormValues: newFormValues,
        selectedVariants: {},
        newProductIds: {},
      };
    }

    // Get all attributes except the quantity-driven one.
    const cartItemAttrs = formValuesArray.filter(
      (attr) => attr.optionId !== quantityEnabledAttribute
    );

    // Normalize optionValues into an array.
    const optionValues: string[] = Array.isArray(qtyDrivenAttr?.optionValue)
      ? qtyDrivenAttr.optionValue
      : qtyDrivenAttr?.optionValue !== undefined
      ? [qtyDrivenAttr.optionValue]
      : [];

    // Build updated values by combining cart item attributes with each option value.
    const updatedValues = optionValues.map((optionValue) => ({
      ...cartItemAttrs.reduce<Record<string, string>>((acc, cartItemAttr) => {
        // Match the form value to its attribute using the "id"
        const attribute = attributes.find(
          ({ id }) => id === cartItemAttr.optionId
        );
        if (attribute) {
          // Use the attribute code as the key
          acc[attribute.attributeCode] = String(cartItemAttr.optionValue);
        }
        return acc;
      }, {}),
      // Add the quantity-driven attribute using its attributeCode
      [qtyDrivenAttribute.attributeCode]: optionValue,
    }));

    // Prepare selectedVariants and newProductIds
    const selectedVariantsRecord: Record<
      string,
      ProductAPI.ConfigurableProductLinks
    > = {};
    const newProductIds: Record<string, string> = {};

    updatedValues.forEach((updatedValue) => {
      const matchingVariant = configurableProductLinks.find(
        (configurableProductLink) =>
          Object.keys(updatedValue).every(
            (key) =>
              configurableProductLink[
                key as keyof ProductAPI.ConfigurableProductLinks
              ] === updatedValue[key]
          )
      );
      if (matchingVariant) {
        const productKey = matchingVariant.productId.toString();
        selectedVariantsRecord[productKey] = matchingVariant;
        const qtyOptionValueId = updatedValue[qtyDrivenAttribute.attributeCode];
        newProductIds[qtyOptionValueId] = productKey;
      }
    });

    // Update the form values by merging new product IDs into the quantity-driven attribute.
    const updatedFormValues: CartWishListFormData["attributes"] = {
      ...newFormValues,
      [qtyDrivenAttribute.id]: {
        ...qtyDrivenAttr,
        productId: newProductIds,
      },
    };

    return {
      updatedFormValues,
      selectedVariants: selectedVariantsRecord,
      newProductIds,
    };
  };

  return {
    alert,
    showAlert,
    clearAlert,
    selectedCurrency,
    taxPriceDisplaySettings,
    calculateProductPrices,
    getSelectedPrintingMethod,
    getPrintingMethods,
    isAddToWishlistEnabled,
    processAttributes,
    hasValidQuantity,
    getRatingConfig,
    stockConfigureClasses,
    stockStatusClass,
    processFormValues,
  };
};
