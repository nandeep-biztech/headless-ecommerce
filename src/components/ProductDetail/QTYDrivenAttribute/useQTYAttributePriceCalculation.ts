import { useFormContext } from "react-hook-form";
import { ProductAPI } from "headless-api-wrapper-types";
import { useQtyAttributeSelection } from "./useQtyAttributeSelection";
import {
  SelectedAttribute,
  SelectedAttributeOption,
} from "./QTYDrivenAttribute.types";

export const useQTYAttributePriceCalculation = (
  selectedValues: SelectedAttribute,
  customerGroupId: string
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
    return findMatchingVariant(option, attribute, configurableProductLinks);
  };

  const getTierPrice = (
    enteredQty: number,
    customerGroupId: string,
    tierPrices: {
      qty: number;
      customerGroupId?: string;
      fixedPrice?: number;
      percentage?: number;
    }[],
    basePrice: number
  ): number => {
    const applicableTiers = tierPrices.filter(
      (tier) =>
        enteredQty >= tier.qty &&
        (!tier.customerGroupId || tier.customerGroupId === customerGroupId)
    );

    if (applicableTiers.length === 0) return basePrice;

    // Calculate prices for all applicable tiers and find the minimum
    const prices = applicableTiers.map(tier => {
      if (tier.fixedPrice !== undefined) {
        return tier.fixedPrice;
      } else if (tier.percentage !== undefined) {
        return (tier.percentage / 100) * basePrice;
      }
      return basePrice;
    });

    return Math.min(...prices);
  };

  const calculatePrice = (
    attribute: ProductAPI.ProductAttribute,
    option: SelectedAttributeOption,
    configurableProductLinks: ProductAPI.ConfigurableProductLinks[],
    tierPrices: {
      qty: number;
      customerGroupId?: string;
      fixedPrice?: number;
      percentage?: number;
    }[]
  ): number => {
    const enteredQty = getEnteredQty(attribute.id, option.id);
    const matchingVariant = getMatchingVariant(
      attribute,
      option,
      configurableProductLinks
    );

    if (!matchingVariant) return 0;

    const basePrice = matchingVariant.basePrice || 0;
    const discountedPrice = matchingVariant.discountedPrice || basePrice;
    const tierPrice = getTierPrice(
      enteredQty,
      customerGroupId,
      tierPrices,
      basePrice
    );

    // Determine final price as the lowest of all
    return enteredQty * Math.min(basePrice, discountedPrice, tierPrice);
  };

  return { calculatePrice };
};
