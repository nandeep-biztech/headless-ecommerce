import { useFormContext } from "react-hook-form";
import { ProductAPI } from "headless-api-wrapper-types";
import { useQtyAttributeSelection } from "./useQtyAttributeSelection";
import {
  SelectedAttribute,
  SelectedAttributeOption,
} from "./QTYDrivenAttribute.types";

export const useQTYAttributePriceCalculation = (
  selectedValues: SelectedAttribute,
  customerGroupId: string,
  currentCurrency: {
    currencyName: string;
    currencySymbol: string;
    currencyRate: string;
  },
  attributes: string[],
  currentLocale?: string
) => {
  const { getValues } = useFormContext();
  const { findMatchingVariant } = useQtyAttributeSelection(selectedValues);

  const getEnteredQty = (attributeId: string, optionId: number): number => {
    const selectedAttributes = getValues("attributes");
    return selectedAttributes[attributeId]?.qty?.[optionId] || 0;
  };

  const getMatchingVariant = (
    attribute: ProductAPI.ProductAttribute,
    option: SelectedAttributeOption,
    configurableProductLinks: ProductAPI.ConfigurableProductLinks[]
  ) => {
    return findMatchingVariant(
      option,
      attribute,
      configurableProductLinks,
      attributes
    );
  };

  const getTierPrice = (
    enteredQty: number,
    customerGroupId: string,
    tierPrices: ProductAPI.ConfigurableProductLinks["tierPrices"],
    basePrice: number
  ): number => {
    const applicableTiers = tierPrices.filter((tier) => {
      return (
        enteredQty >= tier.qty &&
        (!tier.customerGroupId ||
          tier.customerGroupId === Number(customerGroupId))
      );
    });

    if (applicableTiers.length === 0) return basePrice;

    // Calculate prices for all applicable tiers and find the minimum
    const prices = applicableTiers.map((tier) => {
      if (tier.fixedPrice !== undefined) {
        return tier.fixedPrice;
      } else if (tier.percentage !== undefined) {
        return basePrice - (tier.percentage / 100) * basePrice;
      }
      return basePrice;
    });

    return Math.min(...prices);
  };

  const calculatePrice = (
    attribute: ProductAPI.ProductAttribute,
    option: SelectedAttributeOption,
    configurableProductLinks: ProductAPI.ConfigurableProductLinks[]
  ): string => {
    const enteredQty = getEnteredQty(attribute.id, option.id);

    const matchingVariant = getMatchingVariant(
      attribute,
      option,
      configurableProductLinks
    );

    if (!matchingVariant) return formatPrice(0);

    const basePrice = matchingVariant.basePrice || 0;
    const tierPrice = getTierPrice(
      enteredQty,
      customerGroupId,
      matchingVariant.tierPrices,
      basePrice
    );

    // Determine final price as the lowest of all
    return formatPrice(enteredQty * Math.min(basePrice, tierPrice));
  };

  const formatPrice = (price: number) => {
    try {
      const validLocale =
        Intl.NumberFormat.supportedLocalesOf(currentLocale).length > 0
          ? currentLocale
          : "en";

      // Convert price using currency rate
      const convertedPrice = price * Number(currentCurrency.currencyRate);

      return new Intl.NumberFormat(validLocale, {
        style: "currency",
        currency: currentCurrency.currencyName,
        minimumFractionDigits: 2,
      }).format(convertedPrice);
    } catch (error) {
      console.error(error, "locale checking error");
      return new Intl.NumberFormat("en", {
        style: "currency",
        currency: currentCurrency.currencyName,
        minimumFractionDigits: 2,
      }).format(price * Number(currentCurrency.currencyRate));
    }
  };

  return { calculatePrice };
};
