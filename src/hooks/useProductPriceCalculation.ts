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
  currentLocale = "en",
  quantityEnabledAttribute?: string
) => {
  const hasQtyDrivenCustomOptions = useMemo(() => {
    return Boolean(baseProduct.quantityOptions && Object.keys(baseProduct.quantityOptions).length > 0);
  }, [baseProduct.quantityOptions]);

  const quantityEnabledAttributeId = useMemo(() => {
    return Number(quantityEnabledAttribute);
  }, [quantityEnabledAttribute]);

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
      if (hasQtyDrivenCustomOptions) {
        const quantityOptions = baseProduct.quantityOptions?.options ?? baseProduct.quantityOptions?.values ?? [];
        const matchingOption = quantityOptions.find(
          (option) => Number(option.title) === Number(enteredQty)
        );

        if (!matchingOption) {
          return null;
        }

        const optionPrice = Number(matchingOption.price ?? basePrice);
        const calculatedSavePercentage = basePrice > optionPrice
          ? ((basePrice - optionPrice) / basePrice) * 100
          : 0;

        return {
          customerGroupId: 32000,
          fixedPrice: optionPrice,
          qty: Number(matchingOption.title),
          savePercentage: calculatedSavePercentage.toFixed(2),
          fixedPriceExclTax: optionPrice,
        };
      }

      if (!tierPrices || !Array.isArray(tierPrices)) {
        return null;
      }

      const applicableTiers = tierPrices.filter(
        (tier) =>
          Number(enteredQty) >= Number(tier.qty) &&
          (!tier.customerGroupId ||
            Number(tier.customerGroupId) === Number(customerGroupId) ||
            Number(tier.customerGroupId) === 32000)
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
    [customerGroupId, hasQtyDrivenCustomOptions, baseProduct.quantityOptions]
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
      if (hasQtyDrivenCustomOptions) {
        const quantityOptions = baseProduct.quantityOptions?.options ?? baseProduct.quantityOptions?.values ?? [];
        const matchingOption = quantityOptions.find(
          (option) => Number(option.title) === Number(enteredQty)
        );

        if (!matchingOption) {
          return {
            price: basePrice,
            priceExclTax: basePriceExclTax,
            savedPercentage: null,
          };
        }

        const optionPrice = Number(matchingOption.price ?? basePrice);
        const calculatedSavePercentage = basePrice > optionPrice
          ? ((basePrice - optionPrice) / basePrice) * 100
          : 0;

        return {
          price: optionPrice,
          priceExclTax: optionPrice,
          savedPercentage: calculatedSavePercentage,
        };
      }
      
      if (!tierPrices || !Array.isArray(tierPrices)) {
        return {
          price: basePrice,
          priceExclTax: basePriceExclTax,
          savedPercentage: null,
        };
      }

      const applicableTiers = tierPrices.filter(
        (tier) =>
          Number(enteredQty) >= Number(tier.qty) &&
          (!tier.customerGroupId ||
            Number(tier.customerGroupId) === Number(customerGroupId) ||
            Number(tier.customerGroupId) === 32000)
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
    [customerGroupId, hasQtyDrivenCustomOptions]
  );

  // Utility functions for tier price processing
  const parseDateValue = useCallback(
    (value: unknown, isEndDate: boolean = false): Date | null => {
      if (value == null) return null;
      if (value instanceof Date)
        return Number.isNaN(value.getTime()) ? null : value;

      const raw = String(value).trim();
      if (!raw) return null;

      const direct = new Date(raw);
      if (!Number.isNaN(direct.getTime())) {
        // For end dates, set to end of day to include the entire date
        if (isEndDate) {
          direct.setHours(23, 59, 59, 999);
        }
        return direct;
      }

      if (raw.includes(" ")) {
        const withT = new Date(raw.replace(" ", "T"));
        if (!Number.isNaN(withT.getTime())) {
          if (isEndDate) {
            withT.setHours(23, 59, 59, 999);
          }
          return withT;
        }
      }

      return null;
    },
    []
  );

  const isCurrentDateWithinRange = useCallback(
    (dateFrom: Date | null, dateTo: Date | null): boolean => {
      const now = new Date();
      if (dateFrom && now < dateFrom) return false;
      if (dateTo && now > dateTo) return false;
      return true;
    },
    []
  );

  type NormalizedTier = {
    qty: number;
    customerGroupId: number | null;
    priceType: string;
    dateFrom: Date | null;
    dateTo: Date | null;
    price: number | null;
    savePercentage: number | null;
  };

  const normalizeTier = useCallback(
    (tier: ProductAPI.CustomOptionTierPrice): NormalizedTier => {
      const qtyRaw = tier?.qty;
      const customerGroupRaw = tier?.customerGroupId;

      const dateFrom = parseDateValue(tier?.dateFrom ?? null);
      const dateTo = parseDateValue(tier?.dateTo ?? null, true);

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
        dateFrom,
        dateTo,
        price: tier?.price == null ? 0 : Number(tier.price),
        savePercentage:
          tier?.savePercentage == null ? 0 : Number(tier.savePercentage),
      };
    },
    [parseDateValue]
  );

  const filterApplicableTiers = useCallback(
    (
      normalizedTiers: NormalizedTier[],
      enteredQty: number | null,
      customerGroupIdStr: string
    ): NormalizedTier[] => {
      const customerGroupIdNumber = Number(customerGroupIdStr);
      return normalizedTiers.filter((tier) => {
        if (enteredQty !== null && Number(enteredQty) < Number(tier.qty))
          return false;
        if (tier.customerGroupId == null) return true;
        return (
          Number(tier.customerGroupId) === customerGroupIdNumber ||
          Number(tier.customerGroupId) === 32000
        );
      });
    },
    []
  );

  const getCustomOptionTierPrices = useCallback(
    (
      enteredQty: number,
      attributeFormValues: CartWishListFormData["attributes"],
      tierPrices: ProductAPI.CustomOptionTierPrice[],
      basePrice: number,
      basePriceExclTax: number,
      _mageworxOptionTypePrice?: Array<{
        storeId: string;
        priceType: string;
        price: number;
      }>
    ): {
      price: number;
      priceExclTax: number;
      savedPercentage: number | null;
    } => {
      let finalQty = enteredQty;
      if (quantityEnabledAttributeId && attributeFormValues) {
        const quantityOption =
          attributeFormValues[Number(quantityEnabledAttributeId)];

        if (quantityOption && quantityOption.qty) {
          let calculatedQty = 0;
          for (const qtyValue of Object.values(quantityOption.qty)) {
            const numQty = Number(qtyValue);
            if (!isNaN(numQty) && numQty > 0) {
              calculatedQty += numQty;
            }
          }
          finalQty = calculatedQty > 0 ? calculatedQty : enteredQty;
        }
      }
      if (!tierPrices || !Array.isArray(tierPrices)) {
        return {
          price: basePrice,
          priceExclTax: basePriceExclTax,
          savedPercentage: null,
        };
      }

      const normalizedTiers = tierPrices.map(normalizeTier).filter((tier) => {
        const qtyCheck =
          typeof tier.qty === "number" && !Number.isNaN(tier.qty);
        const dateCheck = isCurrentDateWithinRange(tier.dateFrom, tier.dateTo);
        return qtyCheck && dateCheck;
      });

      const applicableTiers = filterApplicableTiers(
        normalizedTiers,
        finalQty,
        customerGroupId
      );

      if (!applicableTiers.length) {
        return {
          price: basePrice,
          priceExclTax: basePriceExclTax,
          savedPercentage: null,
        };
      }

      const bestEffectiveTier = applicableTiers.reduce((best, tier) => {
        return (tier.price ?? 0) < (best.price ?? 0) ? tier : best;
      });

      return {
        price: bestEffectiveTier.price ?? 0,
        priceExclTax: bestEffectiveTier.price ?? 0,
        savedPercentage: bestEffectiveTier.savePercentage ?? 0,
      };
    },
    [
      quantityEnabledAttributeId,
      normalizeTier,
      isCurrentDateWithinRange,
      filterApplicableTiers,
      customerGroupId,
    ]
  );

  const getCustomOptionTierPriceStringsForValue = useCallback(
    (
      tierPrices: ProductAPI.CustomOptionTierPrice[],
      _basePrice: number, // Not used
      value: ProductAPI.OptionValue,
      localization?: {
        buy: string;
        for: string;
        eachAnd: string;
        savePercentage: string;
      }
    ): string[] => {
      if (!tierPrices || tierPrices.length === 0) {
        return [];
      }

      const buyText = localization?.buy ?? "Buy";
      const forText = localization?.for ?? "for";
      const eachAndText = localization?.eachAnd ?? "each and";
      const savePercentageText = localization?.savePercentage ?? "save";

      const normalizedTiers = tierPrices.map(normalizeTier).filter((tier) => {
        const qtyCheck = !Number.isNaN(Number(tier.qty));
        const dateCheck = isCurrentDateWithinRange(tier.dateFrom, tier.dateTo);
        return qtyCheck && dateCheck;
      });

      const applicableTiers = filterApplicableTiers(
        normalizedTiers,
        null,
        customerGroupId
      );

      // Deduplicate tiers with same quantity, price and percentage
      const uniqueTiersMap = new Map<
        string,
        (typeof applicableTiers)[number]
      >();
      applicableTiers.forEach((tier) => {
        const uniqueKey = `${tier.qty}_${tier.price}_${tier.savePercentage ?? "null"
          }`;
        if (!uniqueTiersMap.has(uniqueKey)) {
          uniqueTiersMap.set(uniqueKey, tier);
        }
      });

      // Generate strings from unique tiers
      return Array.from(uniqueTiersMap.values())
        .sort((a, b) => a.qty - b.qty)
        .map((tier) => {
          const formattedPrice = formatPrice(tier.price ?? 0);
          const savedPercentage = tier.savePercentage ?? 0;

          return `${buyText} ${tier.qty} (${value.title})
          ${forText} <span class="font-semibold">${formattedPrice}</span> ${eachAndText} ${savePercentageText.replace(
            "{{save}}",
            Math.round(savedPercentage).toString()
          )}`;
        });
    },
    [
      customerGroupId,
      formatPrice,
      normalizeTier,
      isCurrentDateWithinRange,
      filterApplicableTiers,
    ]
  );

  const getCustomOptionTierPriceStrings = useCallback(
    (
      option: ProductAPI.ProductOption,
      localization?: {
        buy: string;
        for: string;
        eachAnd: string;
        savePercentage: string;
      }
    ): string[] => {
      if (!option.values || option.values.length === 0) {
        return [];
      }

      return option.values.flatMap((value) => {
        const tierPrices = value.tierPrice || [];
        if (!tierPrices || tierPrices.length === 0) {
          return [];
        }

        const basePrice = Number(value.basePrice) || 0;
        return getCustomOptionTierPriceStringsForValue(
          tierPrices,
          basePrice,
          value,
          localization
        );
      });
    },
    [getCustomOptionTierPriceStringsForValue]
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
            designItBasePrice: matchingLink.basePrice,
            designItDiscountedPrice: Math.min(
              matchingLink.basePrice,
              tierPrice,
              matchingLink.discountedPrice
            ),
          };
        }

        return {
          basePrice: getMinPrice("basePrice", quantity),
          basePriceExclTax: getMinPrice("basePrice", quantity),
          discountedPrice: getMinPrice("discountedPrice", quantity),
          discountedPriceExclTax: getMinPrice("discountedPrice", quantity),
          savedTierRulePercentage: null,
          designItBasePrice: getMinPrice("basePrice", quantity),
          designItDiscountedPrice: getMinPrice("discountedPrice", quantity),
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
        designItBasePrice: baseProduct.basePrice,
        designItDiscountedPrice: Math.min(
          baseProduct.basePrice,
          tierPrice,
          baseProduct.discountedPrice
        ),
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
        designItBasePrice: productPrices.designItBasePrice
          ? formatPrice(Number(productPrices.designItBasePrice))
          : undefined,
        designItDiscountedPrice: productPrices.designItDiscountedPrice
          ? formatPrice(Number(productPrices.designItDiscountedPrice))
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
      attributeFormValues: CartWishListFormData["attributes"],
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
                  optionItem,
                ])
              );

              const selectedOptionData = optionValueMap.get(
                Number(selectedOption.optionValue)
              );
              if (selectedOptionData) {
                const tierResult = getCustomOptionTierPrices(
                  quantity,
                  attributeFormValues,
                  selectedOptionData.tierPrice ?? [],
                  selectedOptionData.basePrice ?? 0,
                  selectedOptionData.basePrice ?? 0,
                  selectedOptionData.mageworxOptionTypePrice
                );

                sumOfCustomOptionBasePrice += applyCustomOptionPrice(
                  selectedOptionData.priceType ?? "fixed",
                  selectedOptionData.basePrice ?? 0
                );

                sumOfCustomOptionDiscountedPrice += applyCustomOptionPrice(
                  selectedOptionData.priceType ?? "fixed",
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
                  optionItem,
                ])
              );

              selectedOption.optionValue.forEach((selectedOptionValue) => {
                const selectedOptionData = optionValueMap.get(
                  Number(selectedOptionValue)
                );
                if (selectedOptionData) {
                  const tierResult = getCustomOptionTierPrices(
                    quantity,
                    attributeFormValues,
                    selectedOptionData.tierPrice ?? [],
                    selectedOptionData.basePrice ?? 0,
                    selectedOptionData.basePrice ?? 0,
                    selectedOptionData.mageworxOptionTypePrice
                  );

                  sumOfCustomOptionBasePrice += applyCustomOptionPrice(
                    selectedOptionData.priceType ?? "fixed",
                    selectedOptionData.basePrice ?? 0,
                    tierResult.price
                  );
                  sumOfCustomOptionDiscountedPrice += applyCustomOptionPrice(
                    selectedOptionData.priceType ?? "fixed",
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

  /**
   * Finds the applicable tier price for a given quantity
   */
  const findApplicablePrintingMethodTier = useCallback(
    (
      tierPrices: ProductAPI.PrintingMethodTierPrice[],
      qty: number
    ): ProductAPI.PrintingMethodTierPrice | undefined => {
      return tierPrices.find(
        (tier) => qty >= tier.qtyFrom && qty <= tier.qtyTo
      );
    },
    []
  );

  /**
   * Finds a printing method by ID from product data
   */
  const findPrintingMethodFromProduct = useCallback(
    (
      methodId: string,
      designAreaId: string
    ): ProductAPI.PrintingMethod | null => {
      // Check location-wise printing methods first
      if (baseProduct.locationWisePrintingMethods) {
        const location = baseProduct.locationWisePrintingMethods.find(
          (loc) => loc.designAreaId === designAreaId
        );
        if (location) {
          return (
            location.printingMethods.find(
              (method) => method.printingMethodId === methodId
            ) ?? null
          );
        }
      }

      // Check standard printing methods
      if (baseProduct.standardPrintingMethods) {
        return (
          baseProduct.standardPrintingMethods.printingMethods.find(
            (method) => method.printingMethodId === methodId
          ) ?? null
        );
      }

      return null;
    },
    [baseProduct]
  );

  /**
   * Finds a matching option from printing method using color and size values
   */
  const findMatchingPrintingMethodOption = useCallback(
    (
      method: ProductAPI.PrintingMethod | null,
      colorValue?: string,
      sizeValue?: string
    ): ProductAPI.PrintingMethodOption | null => {
      if (!method?.options) return null;

      const options = method.options as ProductAPI.PrintingMethodOption[];

      // If it's a flat option (type === 1), return the first option
      if (options.length > 0 && options[0]?.type === 1) {
        return options[0];
      }

      // If both color and size are provided, find matching option
      if (colorValue && sizeValue) {
        return (
          options.find(
            (opt) =>
              opt.colorValue === colorValue && opt.sizeValue === sizeValue
          ) ?? null
        );
      }

      // If no match found, return null
      return null;
    },
    []
  );

  /**
   * Calculates printing method price with tier pricing logic
   * Matches the logic from usePrintingMethodPricing hook
   */
  const calculatePrintingMethodPrice = useCallback(
    (
      printingMethodFormValues: PrintingMethodFormData[],
      quantity: number
    ) => {
      let sumOfPrintingMethodPrice = 0;

      printingMethodFormValues.forEach((printingMethodFormValue) => {
        if (
          !printingMethodFormValue.enabled ||
          !printingMethodFormValue.id
        ) {
          return;
        }

        // Find the printing method from product data
        const printingMethod = findPrintingMethodFromProduct(
          printingMethodFormValue.id,
          printingMethodFormValue.designAreaId
        );

        if (!printingMethod) {
          // Fallback to stored price if method not found
          if (printingMethodFormValue.price) {
            sumOfPrintingMethodPrice += Number(printingMethodFormValue.price);
          }
          return;
        }

        // Find the matching option
        const selectedOption = findMatchingPrintingMethodOption(
          printingMethod,
          printingMethodFormValue.colorValue,
          printingMethodFormValue.sizeValue
        );

        // If selectedOption is null, use printingMethod price
        if (!selectedOption) {
          sumOfPrintingMethodPrice += printingMethod.price ?? 0;
          return;
        }

        // Check for applicable tier price
        const applicableTier = findApplicablePrintingMethodTier(
          selectedOption.tierPrices,
          quantity
        );

        if (applicableTier) {
          // Tier pricing: printingPrice + setupPrice (no multiplication with quantity)
          sumOfPrintingMethodPrice +=
            applicableTier.printingPrice + applicableTier.setupPrice;
        } else {
          // Base pricing: basePrice + setupPrice (no multiplication with quantity)
          sumOfPrintingMethodPrice +=
            selectedOption.basePrice + selectedOption.setupPrice;
        }
      });

      return sumOfPrintingMethodPrice;
    },
    [
      findPrintingMethodFromProduct,
      findMatchingPrintingMethodOption,
      findApplicablePrintingMethodTier,
    ]
  );

  const calculateProductPrice = useCallback(
    (
      customOptionFormValues: CartAPI.AddToCartOption[],
      attributeFormValues: CartWishListFormData["attributes"],
      quantity: number,
      printingMethodFormValues: PrintingMethodFormData[],
      canvasResizingOptionFormValues: CanvasResizingOptionFormData
    ) => {
      const productPrices = getProductPrices(quantity);
      const { sumOfCustomOptionBasePrice, sumOfCustomOptionDiscountedPrice } =
        calculateCustomOptionPrice(
          customOptionFormValues,
          attributeFormValues,
          baseProduct,
          quantity,
          productPrices.savedTierRulePercentage
        );

      const printingMethodPrice = calculatePrintingMethodPrice(
        printingMethodFormValues,
        quantity
      );

      return getFormattedProductPrices({
        basePrice:
          (productPrices.basePrice ?? 0) +
          sumOfCustomOptionBasePrice +
          (canvasResizingOptionFormValues.basePrice ?? 0),
        basePriceExclTax:
          (productPrices.basePriceExclTax ?? 0) +
          sumOfCustomOptionBasePrice +
          (canvasResizingOptionFormValues.basePrice ?? 0),
        discountedPrice:
          (productPrices.discountedPrice ?? 0) +
          sumOfCustomOptionDiscountedPrice +
          (canvasResizingOptionFormValues.price ?? 0),
        discountedPriceExclTax:
          (productPrices.discountedPriceExclTax ?? 0) +
          sumOfCustomOptionDiscountedPrice +
          (canvasResizingOptionFormValues.price ?? 0),
        designItBasePrice:
          (productPrices.basePrice ?? 0) +
          sumOfCustomOptionBasePrice +
          printingMethodPrice +
          (canvasResizingOptionFormValues.basePrice ?? 0),
        designItDiscountedPrice:
          (productPrices.discountedPrice ?? 0) +
          sumOfCustomOptionDiscountedPrice +
          printingMethodPrice +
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
      attributeFormValues: CartWishListFormData["attributes"],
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
        designItBasePrice: 0,
        designItDiscountedPrice: 0,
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
          attributeFormValues,
          baseProduct,
          quantity,
          savedPercentage
        );

      const sumOfPrintingMethodPrice = calculatePrintingMethodPrice(
        printingMethodFormValues,
        quantity
      );

      const finalBasePriceWithQTY =
        (basePrice +
          sumOfCustomOptionBasePrice +
          (canvasResizingOptionFormValues.basePrice ?? 0)) *
        quantity;
      const finalDiscountedPriceWithQTY =
        (finalDiscountedPrice +
          sumOfCustomOptionDiscountedPrice +
          (canvasResizingOptionFormValues.price ?? 0)) *
        quantity;

      const finalDesignItBasePriceWithQTY =
        (basePrice +
          sumOfCustomOptionBasePrice +
          sumOfPrintingMethodPrice +
          (canvasResizingOptionFormValues.basePrice ?? 0)) *
        quantity;
      const finalDesignItDiscountedPriceWithQTY =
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
        designItBasePrice: finalDesignItBasePriceWithQTY,
        designItDiscountedPrice: finalDesignItDiscountedPriceWithQTY,
      };

      return shouldReturnFormattedPrice
        ? getFormattedProductPrices(finalProductPrices)
        : finalProductPrices;
    },
    [
      baseProduct,
      calculateCustomOptionPrice,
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
      let sumDesignItBasePrice = 0,
        sumDesignItDiscountedPrice = 0;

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
              designItBasePrice,
              designItDiscountedPrice,
            } = getPriceByQtyAndAttributes(
              qty,
              customOptionFormValues,
              attributeFormValues,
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
              designItBasePrice: Number(designItBasePrice ?? 0),
              designItDiscountedPrice: Number(designItDiscountedPrice ?? 0),
            });

            sumBasePrice += Number(basePrice ?? 0);
            sumBasePriceExclTax += Number(basePriceExclTax ?? 0);
            sumDiscountedPrice += Number(discountedPrice ?? 0);
            sumDiscountedPriceExclTax += Number(discountedPriceExclTax ?? 0);
            sumDesignItBasePrice += Number(designItBasePrice ?? 0);
            sumDesignItDiscountedPrice += Number(designItDiscountedPrice ?? 0);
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
          designItBasePrice: sumDesignItBasePrice,
          designItDiscountedPrice: sumDesignItDiscountedPrice,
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
    getCustomOptionTierPriceStrings,
    getCustomOptionTierPriceStringsForValue,
    calculatePrintingMethodPrice
  };
};
