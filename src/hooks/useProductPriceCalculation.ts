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
} from "headless-api-wrapper-types";
import { useCallback, useMemo } from "react";
import { validateLocale } from "@/utils/currency";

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
    return validateLocale(currentLocale);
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

  const getCustomOptionTierPrices = useCallback(
    (
      enteredQty: number,
      tierPrices: ProductAPI.CustomOptionTierPrice[],
      basePrice: number,
      basePriceExclTax: number
    ): {
      price: number;
      priceExclTax: number;
    } => {
      if (!tierPrices || !Array.isArray(tierPrices)) {
        return {
          price: basePrice,
          priceExclTax: basePriceExclTax,
        };
      }

      const parseDateValue = (value: unknown): Date | null => {
        if (value == null) return null;
        if (value instanceof Date)
          return Number.isNaN(value.getTime()) ? null : value;

        const raw = String(value).trim();
        if (!raw) return null;

        const direct = new Date(raw);
        if (!Number.isNaN(direct.getTime())) return direct;

        // Handle common "YYYY-MM-DD HH:mm:ss" format
        if (raw.includes(" ")) {
          const withT = new Date(raw.replace(" ", "T"));
          if (!Number.isNaN(withT.getTime())) return withT;
        }

        return null;
      };

      const isCurrentDateWithinRange = (
        dateFrom: Date | null,
        dateTo: Date | null
      ) => {
        const now = new Date();
        if (dateFrom && now < dateFrom) return false;
        if (dateTo && now > dateTo) return false;
        return true;
      };

      const normalizeTier = (tier: (typeof tierPrices)[number]) => {
        const qtyRaw = tier?.qty;
        const customerGroupRaw = tier?.customerGroupId;
        const dateFromRaw = tier?.dateFrom ?? null;
        const dateToRaw = tier?.dateTo ?? null;

        return {
          qty:
            typeof qtyRaw === "number" && !Number.isNaN(qtyRaw)
              ? qtyRaw
              : Number(qtyRaw),
          customerGroupId:
            customerGroupRaw == null || customerGroupRaw === ""
              ? null
              : Number(customerGroupRaw),
          priceType: (tier?.priceType ?? "").toString(),
          dateFrom: parseDateValue(dateFromRaw),
          dateTo: parseDateValue(dateToRaw),
          price: tier?.price == null ? null : Number(tier.price),
        };
      };

      const getEffectiveTierPrice = (
        tier: ReturnType<typeof normalizeTier>
      ) => {
        const tierPriceType = tier.priceType;

        const percentRaw = tier.price;

        if (
          tierPriceType === "percentage_discount" &&
          typeof percentRaw === "number" &&
          !Number.isNaN(percentRaw)
        ) {
          const percent = Math.max(0, Math.min(100, percentRaw));
          const discountMultiplier = 1 - percent / 100;

          return {
            price: basePrice * discountMultiplier,
            priceExclTax: basePriceExclTax * discountMultiplier,
          };
        }

        const fixedCandidate = tier.price;
        const effectiveFixed =
          typeof fixedCandidate === "number" &&
          !Number.isNaN(fixedCandidate) &&
          fixedCandidate != null
            ? fixedCandidate
            : basePrice;

        const effectiveFixedExclTax = basePriceExclTax;

        return {
          price: effectiveFixed,
          priceExclTax: effectiveFixedExclTax,
        };
      };

      const normalizedTiers = tierPrices
        .map(normalizeTier)
        .filter(
          (tier) =>
            typeof tier.qty === "number" &&
            !Number.isNaN(tier.qty) &&
            isCurrentDateWithinRange(tier.dateFrom, tier.dateTo)
        );

      const applicableTiers = normalizedTiers.filter((tier) => {
        if (enteredQty < tier.qty) return false;
        if (tier.customerGroupId == null) return true;

        const customerGroupIdNumber = Number(customerGroupId);
        return (
          tier.customerGroupId === customerGroupIdNumber ||
          tier.customerGroupId === 32000
        );
      });

      if (!applicableTiers.length) {
        return {
          price: basePrice,
          priceExclTax: basePriceExclTax,
        };
      }

      const bestEffectiveTier = applicableTiers.reduce((best, tier) => {
        const current = getEffectiveTierPrice(tier);
        const bestCurrent = getEffectiveTierPrice(best);
        return current.price < bestCurrent.price ? tier : best;
      });

      return getEffectiveTierPrice(bestEffectiveTier);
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
    tierPrice: number | null = null,
    savedTierRulePercentage: number | null = null
  ): number => {
    const safeCustomOptionPrice = customOptionPrice ?? 0;
    const safeTierPrice =
      typeof tierPrice === "number" && !Number.isNaN(tierPrice)
        ? tierPrice
        : null;
    const safeSavedTierRulePercentage =
      typeof savedTierRulePercentage === "number" &&
      !Number.isNaN(savedTierRulePercentage)
        ? savedTierRulePercentage
        : null;
    const minimumPrice =
      safeTierPrice != null
        ? Math.min(safeCustomOptionPrice, safeTierPrice)
        : safeCustomOptionPrice;

    if (
      customOptionPriceType === "fixed" ||
      (customOptionPriceType === "percent" && !savedTierRulePercentage)
    ) {
      return minimumPrice;
    }

    if (
      customOptionPriceType !== "percent" ||
      safeSavedTierRulePercentage == null
    ) {
      return 0;
    }

    const percentAdjustedPrice =
      safeCustomOptionPrice -
      (safeSavedTierRulePercentage / 100) * safeCustomOptionPrice;

    return safeTierPrice != null
      ? Math.min(percentAdjustedPrice, safeTierPrice)
      : percentAdjustedPrice;
  };

  const calculateCustomOptionPrice = useCallback(
    (
      customOptionFormValues: CartAPI.AddToCartOption[],
      baseProduct: ProductAPI.ProductDetailsResult,
      quantity: number = 1,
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
                null,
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
                    tierPrices: optionItem.tierPrice,
                  },
                ])
              );

              const selectedOptionData = optionValueMap.get(
                Number(selectedOption.optionValue)
              );
              if (selectedOptionData) {
                const tierResult = getCustomOptionTierPrices(
                  quantity,
                  selectedOptionData.tierPrices ?? [],
                  selectedOptionData.basePrice ?? 0,
                  selectedOptionData.basePrice ?? 0
                );

                sumOfCustomOptionBasePrice += applyCustomOptionPrice(
                  selectedOptionData.priceType,
                  selectedOptionData.basePrice
                );

                sumOfCustomOptionDiscountedPrice += applyCustomOptionPrice(
                  selectedOptionData.priceType,
                  selectedOptionData.price ?? 0,
                  tierResult.price,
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
                    tierPrices: optionItem.tierPrice,
                  },
                ])
              );

              selectedOption.optionValue.forEach((selectedOptionValue) => {
                const selectedOptionData = optionValueMap.get(
                  Number(selectedOptionValue)
                );
                if (selectedOptionData) {
                  const tierResult = getCustomOptionTierPrices(
                    quantity,
                    selectedOptionData.tierPrices ?? [],
                    selectedOptionData.basePrice ?? 0,
                    selectedOptionData.basePrice ?? 0
                  );

                  sumOfCustomOptionBasePrice += applyCustomOptionPrice(
                    selectedOptionData.priceType,
                    selectedOptionData.basePrice,
                    tierResult.price
                  );
                  sumOfCustomOptionDiscountedPrice += applyCustomOptionPrice(
                    selectedOptionData.priceType,
                    tierResult.price ?? selectedOptionData.price ?? 0,
                    tierResult.price,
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
          quantity,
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
          quantity,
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
    getCustomOptionTierPrices,
  };
};
