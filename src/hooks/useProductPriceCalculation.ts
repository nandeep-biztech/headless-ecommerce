import {
  ProductFormattedPrices,
  ProductPrices,
} from "@/components/ProductDetail/ProductDetail.types";
import { CartAPI, ProductAPI } from "headless-api-wrapper-types";
import {
  CanvasResizingOptionFormData,
  CartWishListFormData,
  PrintingMethodFormData,
} from "headless-ui-components/Cart/CartForm";
import { useCallback, useMemo } from "react";

export const useProductPriceCalculation = (
  baseProduct: ProductAPI.ProductDetailsResult,
  currentVariantProductDetails: ProductAPI.ProductDetailsResult,
  customerGroupId: string,
  currentCurrency: {
    currencyName: string;
    currencySymbol: string;
    currencyRate: string;
  },
  currentLocale = "en"
) => {
  const validLocale = useMemo(() => {
    return Intl.NumberFormat.supportedLocalesOf(currentLocale).length > 0
      ? currentLocale
      : "en";
  }, [currentLocale]);

  const formatPrice = useCallback(
    (price: number) => {
      return new Intl.NumberFormat(validLocale, {
        style: "currency",
        currency: currentCurrency.currencyName,
        minimumFractionDigits: 2,
      }).format(price);
    },
    [validLocale, currentCurrency.currencyName]
  );

  const getApplicableTierPriceRule = useCallback(
    (
      enteredQty: number,
      tierPrices: ProductAPI.ConfigurableProductLinks["tierPrices"],
      basePrice: number
    ) => {
      const applicableTiers = tierPrices.filter(
        (tier) =>
          enteredQty >= tier.qty &&
          (!tier.customerGroupId ||
            tier.customerGroupId === Number(customerGroupId) ||
            tier.customerGroupId === 32000) // 32000 represents ALL_GROUPS_ID
      );

      if (!applicableTiers.length) {
        return null;
      }

      const bestTier = applicableTiers.reduce((best, tier) => {
        return (tier.fixedPrice ?? basePrice) < (best.fixedPrice ?? basePrice)
          ? tier
          : best;
      });

      return bestTier;
    },
    [customerGroupId]
  );
  const getTierPrices = useCallback(
    (
      enteredQty: number,
      tierPrices: ProductAPI.ConfigurableProductLinks["tierPrices"],
      basePrice: number,
      basePriceExclTax: number
    ): {
      price: number;
      priceExclTax: number;
      savedPercentage: number | null;
    } => {
      // Handle undefined or null tierPrices
      if (!tierPrices || !Array.isArray(tierPrices)) {
        return {
          price: basePrice,
          priceExclTax: basePriceExclTax,
          savedPercentage: null,
        };
      }

      const applicableTiers = tierPrices.filter(
        (tier) =>
          enteredQty >= tier.qty &&
          (!tier.customerGroupId ||
            tier.customerGroupId === Number(customerGroupId) ||
            tier.customerGroupId === 32000) // 32000 represents ALL_GROUPS_ID
      );

      if (!applicableTiers.length) {
        return {
          price: basePrice,
          priceExclTax: basePriceExclTax,
          savedPercentage: null,
        };
      }

      const bestTier = applicableTiers.reduce((best, tier) => {
        return (tier.fixedPrice ?? basePrice) < (best.fixedPrice ?? basePrice)
          ? tier
          : best;
      });

      return {
        price: bestTier.fixedPrice ?? basePrice,
        priceExclTax: bestTier.fixedPriceExclTax ?? basePriceExclTax,
        savedPercentage: Number(bestTier.savePercentage),
      };
    },
    [customerGroupId]
  );

  const getMinPrice = useCallback(
    (key: keyof ProductAPI.ConfigurableProductLinks, quantity: number) => {
      const validPrices = baseProduct.configurableProductLinks
        .map((link) => link[key])
        .filter(
          (value): value is number => typeof value === "number" && !isNaN(value)
        );

      const tierPrices = baseProduct.configurableProductLinks.map(
        (link) =>
          getTierPrices(
            quantity,
            link.tierPrices,
            link.basePrice ?? 0,
            link.basePrice ?? 0
          ).price
      );

      const validTierPrices = tierPrices.filter(
        (value): value is number => typeof value === "number" && !isNaN(value)
      );

      return [...validPrices, ...validTierPrices].length > 0
        ? Math.min(...[...validPrices, ...validTierPrices])
        : undefined;
    },
    [baseProduct.configurableProductLinks, getTierPrices]
  );

  const getProductPrices = useCallback(
    (quantity: number = 1) => {
      if (baseProduct.typeId === "configurable") {
        const matchingLink = baseProduct.configurableProductLinks.find(
          (link) =>
            link.productId === currentVariantProductDetails.id.toString()
        );

        if (matchingLink) {
          const { price: tierPrice, savedPercentage } = getTierPrices(
            quantity,
            matchingLink.tierPrices,
            matchingLink.basePrice,
            matchingLink.basePrice
          );

          return {
            basePrice: matchingLink.basePrice,
            basePriceExclTax: matchingLink.basePrice,
            discountedPrice: Math.min(
              matchingLink.basePrice,
              tierPrice,
              matchingLink.discountedPrice
            ),
            discountedPriceExclTax: Math.min(
              matchingLink.basePrice,
              tierPrice,
              matchingLink.discountedPrice
            ),
            savedTierRulePercentage: savedPercentage,
          };
        }

        return {
          basePrice: getMinPrice("basePrice", quantity),
          basePriceExclTax: getMinPrice("basePrice", quantity),
          discountedPrice: getMinPrice("discountedPrice", quantity),
          discountedPriceExclTax: getMinPrice("discountedPrice", quantity),
          savedTierRulePercentage: null,
        };
      }

      const { price: tierPrice, savedPercentage } = getTierPrices(
        quantity,
        baseProduct.tierPrices ?? [],
        baseProduct.basePrice,
        baseProduct.basePrice
      );

      return {
        basePrice: baseProduct.basePrice,
        basePriceExclTax: baseProduct.basePrice,
        discountedPrice: Math.min(
          baseProduct.basePrice,
          tierPrice,
          baseProduct.discountedPrice
        ),
        discountedPriceExclTax: Math.min(
          baseProduct.basePrice,
          tierPrice,
          baseProduct.discountedPrice
        ),
        savedTierRulePercentage: savedPercentage,
      };
    },
    [baseProduct, currentVariantProductDetails, getMinPrice, getTierPrices]
  );

  const getFormattedProductPrices = useCallback(
    (productPrices: ProductPrices): ProductFormattedPrices => {
      return {
        basePrice: productPrices.basePrice
          ? formatPrice(Number(productPrices.basePrice))
          : undefined,
        basePriceExclTax: productPrices.basePriceExclTax
          ? formatPrice(Number(productPrices.basePriceExclTax))
          : undefined,
        discountedPrice: productPrices.discountedPrice
          ? formatPrice(Number(productPrices.discountedPrice))
          : undefined,
        discountedPriceExclTax: productPrices.discountedPriceExclTax
          ? formatPrice(Number(productPrices.discountedPriceExclTax))
          : undefined,
      };
    },
    [formatPrice]
  );

  const applyCustomOptionPrice = (
    customOptionPriceType: string,
    customOptionPrice: number,
    savedTierRulePercentage: number | null = null
  ): number => {
    if (
      customOptionPriceType === "fixed" ||
      (customOptionPriceType === "percent" && !savedTierRulePercentage)
    ) {
      return customOptionPrice ?? 0;
    }

    return customOptionPriceType === "percent" && savedTierRulePercentage
      ? customOptionPrice - (savedTierRulePercentage / 100) * customOptionPrice
      : 0;
  };

  const calculateCustomOptionPrice = useCallback(
    (
      customOptionFormValues: CartAPI.AddToCartOption[],
      baseProduct: ProductAPI.ProductDetailsResult,
      savedTierRulePercentage: number | null = null
    ) => {
      let sumOfCustomOptionBasePrice = 0;
      let sumOfCustomOptionDiscountedPrice = 0;

      const optionTypeGroups: Record<
        string,
        "textField" | "singleSelection" | "multipleSelection" | "fileField"
      > = {
        field: "textField",
        area: "textField",
        drop_down: "singleSelection",
        radio: "singleSelection",
        multiple: "multipleSelection",
        checkbox: "multipleSelection",
        file: "fileField",
      };

      baseProduct.options?.forEach((option) => {
        const selectedOption = customOptionFormValues.find(
          (customOptionValue) =>
            customOptionValue.optionId === option.optionId.toString()
        );

        if (!selectedOption) return;

        const optionCategory = optionTypeGroups[option.type ?? ""];

        switch (optionCategory) {
          case "textField":
          case "fileField":
            if (
              typeof selectedOption.optionValue === "string" &&
              selectedOption.optionValue.trim()
            ) {
              sumOfCustomOptionBasePrice += applyCustomOptionPrice(
                option.priceType ?? "fixed",
                option.basePrice ?? 0
              );
              sumOfCustomOptionDiscountedPrice += applyCustomOptionPrice(
                option.priceType ?? "fixed",
                option.price ?? 0,
                savedTierRulePercentage
              );
            }
            break;

          case "singleSelection":
            if (
              typeof selectedOption.optionValue === "string" &&
              selectedOption.optionValue
            ) {
              const optionValueMap = new Map(
                option.values?.map((optionItem) => [
                  optionItem.optionTypeId,
                  {
                    price: optionItem.price ?? 0,
                    basePrice: optionItem.basePrice ?? 0,
                    priceType: optionItem.priceType ?? "fixed",
                  },
                ])
              );

              const selectedOptionData = optionValueMap.get(
                Number(selectedOption.optionValue)
              );
              if (selectedOptionData) {
                sumOfCustomOptionBasePrice += applyCustomOptionPrice(
                  selectedOptionData.priceType,
                  selectedOptionData.basePrice
                );
                sumOfCustomOptionDiscountedPrice += applyCustomOptionPrice(
                  selectedOptionData.priceType,
                  selectedOptionData.price,
                  savedTierRulePercentage
                );
              }
            }
            break;

          case "multipleSelection":
            if (
              Array.isArray(selectedOption.optionValue) &&
              selectedOption.optionValue.length
            ) {
              const optionValueMap = new Map(
                option.values?.map((optionItem) => [
                  optionItem.optionTypeId,
                  {
                    price: optionItem.price ?? 0,
                    basePrice: optionItem.basePrice ?? 0,
                    priceType: optionItem.priceType ?? "fixed",
                  },
                ])
              );

              selectedOption.optionValue.forEach((selectedOptionValue) => {
                const selectedOptionData = optionValueMap.get(
                  Number(selectedOptionValue)
                );
                if (selectedOptionData) {
                  sumOfCustomOptionBasePrice += applyCustomOptionPrice(
                    selectedOptionData.priceType,
                    selectedOptionData.basePrice
                  );
                  sumOfCustomOptionDiscountedPrice += applyCustomOptionPrice(
                    selectedOptionData.priceType,
                    selectedOptionData.price,
                    savedTierRulePercentage
                  );
                }
              });
            }
            break;
        }
      });

      return { sumOfCustomOptionBasePrice, sumOfCustomOptionDiscountedPrice };
    },
    []
  );

  const calculatePrintingMethodPrice = useCallback(
    (printingMethodFormValues: PrintingMethodFormData[]) => {
      let sumOfPrintingMethodPrice = 0;

      printingMethodFormValues.forEach((printingMethodFormValue) => {
        if (
          printingMethodFormValue.enabled &&
          printingMethodFormValue.id &&
          printingMethodFormValue.price
        ) {
          sumOfPrintingMethodPrice += Number(printingMethodFormValue.price);
        }
      });

      return sumOfPrintingMethodPrice;
    },
    []
  );

  const calculateProductPrice = useCallback(
    (
      customOptionFormValues: CartAPI.AddToCartOption[],
      quantity: number,
      printingMethodFormValues: PrintingMethodFormData[],
      canvasResizingOptionFormValues: CanvasResizingOptionFormData
    ) => {
      const productPrices = getProductPrices(quantity);
      const { sumOfCustomOptionBasePrice, sumOfCustomOptionDiscountedPrice } =
        calculateCustomOptionPrice(
          customOptionFormValues,
          baseProduct,
          productPrices.savedTierRulePercentage
        );
      const sumOfPrintingMethodPrice = calculatePrintingMethodPrice(
        printingMethodFormValues
      );

      return getFormattedProductPrices({
        basePrice:
          (productPrices.basePrice ?? 0) +
          sumOfCustomOptionBasePrice +
          sumOfPrintingMethodPrice +
          (canvasResizingOptionFormValues.basePrice ?? 0),
        basePriceExclTax:
          (productPrices.basePriceExclTax ?? 0) +
          sumOfCustomOptionBasePrice +
          sumOfPrintingMethodPrice +
          (canvasResizingOptionFormValues.basePrice ?? 0),
        discountedPrice:
          (productPrices.discountedPrice ?? 0) +
          sumOfCustomOptionDiscountedPrice +
          sumOfPrintingMethodPrice +
          (canvasResizingOptionFormValues.price ?? 0),
        discountedPriceExclTax:
          (productPrices.discountedPriceExclTax ?? 0) +
          sumOfCustomOptionDiscountedPrice +
          sumOfPrintingMethodPrice +
          (canvasResizingOptionFormValues.price ?? 0),
      });
    },
    [
      getProductPrices,
      calculateCustomOptionPrice,
      baseProduct,
      calculatePrintingMethodPrice,
      getFormattedProductPrices,
    ]
  );

  const getPriceByQtyAndAttributes = useCallback(
    (
      enteredQty: number | null,
      customOptionFormValues: CartAPI.AddToCartOption[],
      printingMethodFormValues: PrintingMethodFormData[],
      canvasResizingOptionFormValues: CanvasResizingOptionFormData,
      matchingVariant?: ProductAPI.ConfigurableProductLinks,
      shouldReturnFormattedPrice: boolean = true
    ): ProductPrices | ProductFormattedPrices => {
      const defaultPrices = {
        basePrice: 0,
        basePriceExclTax: 0,
        discountedPrice: 0,
        discountedPriceExclTax: 0,
      };

      if (!matchingVariant) {
        return shouldReturnFormattedPrice
          ? getFormattedProductPrices(defaultPrices)
          : defaultPrices;
      }

      const quantity = enteredQty ?? 0;
      const { basePrice, discountedPrice, tierPrices } = matchingVariant;

      const { price: tierPrice, savedPercentage } = getTierPrices(
        quantity,
        tierPrices,
        basePrice,
        basePrice
      );

      const finalDiscountedPrice = Math.min(
        basePrice,
        tierPrice,
        discountedPrice
      );

      const { sumOfCustomOptionBasePrice, sumOfCustomOptionDiscountedPrice } =
        calculateCustomOptionPrice(
          customOptionFormValues,
          baseProduct,
          savedPercentage
        );
      const sumOfPrintingMethodPrice = calculatePrintingMethodPrice(
        printingMethodFormValues
      );

      const finalBasePriceWithQTY =
        (basePrice +
          sumOfCustomOptionBasePrice +
          sumOfPrintingMethodPrice +
          (canvasResizingOptionFormValues.basePrice ?? 0)) *
        quantity;
      const finalDiscountedPriceWithQTY =
        (finalDiscountedPrice +
          sumOfCustomOptionDiscountedPrice +
          sumOfPrintingMethodPrice +
          (canvasResizingOptionFormValues.price ?? 0)) *
        quantity;

      const finalProductPrices = {
        basePrice: finalBasePriceWithQTY,
        basePriceExclTax: finalBasePriceWithQTY,
        discountedPrice: finalDiscountedPriceWithQTY,
        discountedPriceExclTax: finalDiscountedPriceWithQTY,
      };

      return shouldReturnFormattedPrice
        ? getFormattedProductPrices(finalProductPrices)
        : finalProductPrices;
    },
    [
      baseProduct,
      calculateCustomOptionPrice,
      calculatePrintingMethodPrice,
      getFormattedProductPrices,
      getTierPrices,
    ]
  );

  const calculateProductPriceForCQD = useCallback(
    (
      customOptionFormValues: CartAPI.AddToCartOption[],
      printingMethodFormValues: PrintingMethodFormData[],
      attributeFormValues: CartWishListFormData["attributes"],
      canvasResizingOptionFormValues: CanvasResizingOptionFormData,
      matchingVariants: ProductAPI.ConfigurableProductLinks[],
      qtyDrivenAttributeID?: string
    ) => {
      const variantPrices: Record<string, ProductFormattedPrices> = {};
      const optionValues =
        attributeFormValues[Number(qtyDrivenAttributeID)]?.optionValue;
      const optionQuantities =
        attributeFormValues[Number(qtyDrivenAttributeID)]?.qty;
      const optionProductIds =
        attributeFormValues[Number(qtyDrivenAttributeID)]?.productId;

      let sumBasePrice = 0,
        sumBasePriceExclTax = 0;
      let sumDiscountedPrice = 0,
        sumDiscountedPriceExclTax = 0;

      if (Array.isArray(optionValues) && optionQuantities && optionProductIds) {
        optionValues.forEach((optionValue) => {
          const qty = optionQuantities[Number(optionValue)];
          const productId = optionProductIds[Number(optionValue)];
          const variant = matchingVariants[productId];

          if (qty && productId && variant) {
            const {
              basePrice,
              basePriceExclTax,
              discountedPrice,
              discountedPriceExclTax,
            } = getPriceByQtyAndAttributes(
              qty,
              customOptionFormValues,
              printingMethodFormValues,
              canvasResizingOptionFormValues,
              variant,
              false
            );

            variantPrices[optionValue] = getFormattedProductPrices({
              basePrice: Number(basePrice ?? 0),
              basePriceExclTax: Number(basePriceExclTax ?? 0),
              discountedPrice: Number(discountedPrice ?? 0),
              discountedPriceExclTax: Number(discountedPriceExclTax ?? 0),
            });

            sumBasePrice += Number(basePrice ?? 0);
            sumBasePriceExclTax += Number(basePriceExclTax ?? 0);
            sumDiscountedPrice += Number(discountedPrice ?? 0);
            sumDiscountedPriceExclTax += Number(discountedPriceExclTax ?? 0);
          }
        });
      }

      return {
        variantPrices,
        productPrices: getFormattedProductPrices({
          basePrice: sumBasePrice,
          basePriceExclTax: sumBasePriceExclTax,
          discountedPrice: sumDiscountedPrice,
          discountedPriceExclTax: sumDiscountedPriceExclTax,
        }),
      };
    },
    [getFormattedProductPrices, getPriceByQtyAndAttributes]
  );

  return {
    formatPrice,
    getProductPrices,
    getFormattedProductPrices,
    calculateProductPrice,
    applyCustomOptionPrice,
    calculateProductPriceForCQD,
    getPriceByQtyAndAttributes,
    getTierPrices,
    getApplicableTierPriceRule,
  };
};
