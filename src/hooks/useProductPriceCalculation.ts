import {
  ProductFormattedPrices,
  ProductPrices,
} from "@/components/ProductDetail/ProductDetails.types";
import { CartAPI, ProductAPI } from "headless-api-wrapper-types";
import { PrintingMethodFormData } from "headless-ui-components/Cart/CartForm";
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

  const getTierPrices = useCallback(
    (
      enteredQty: number,
      tierPrices: ProductAPI.ConfigurableProductLinks["tierPrices"],
      basePrice: number,
      basePriceExclTax: number
    ): { price: number; priceExclTax: number } => {
      const applicableTiers = tierPrices.filter(
        (tier) =>
          enteredQty >= tier.qty &&
          (!tier.customerGroupId ||
            tier.customerGroupId === Number(customerGroupId) ||
            tier.customerGroupId === 32000) // 32000 represents ALL_GROUPS_ID
      );

      if (!applicableTiers.length) {
        return { price: basePrice, priceExclTax: basePriceExclTax };
      }

      const bestTier = applicableTiers.reduce((best, tier) => {
        return (tier.fixedPrice ?? basePrice) < (best.fixedPrice ?? basePrice)
          ? tier
          : best;
      });

      return {
        price: bestTier.fixedPrice ?? basePrice,
        priceExclTax: bestTier.fixedPriceExclTax ?? basePriceExclTax,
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
          const { price: tierPrice } = getTierPrices(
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
          };
        }

        return {
          basePrice: getMinPrice("basePrice", quantity),
          basePriceExclTax: getMinPrice("basePrice", quantity),
          discountedPrice: getMinPrice("discountedPrice", quantity),
          discountedPriceExclTax: getMinPrice("discountedPrice", quantity),
        };
      }

      const { price: tierPrice } = getTierPrices(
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
    priceType: string,
    basePrice: number,
    price: number
  ): number => {
    if (priceType === "fixed") {
      return price ?? 0;
    } else if (priceType === "percent") {
      return ((price ?? 0) / 100) * basePrice;
    }
    return 0;
  };

  const calculateCustomOptionPrice = useCallback(
    (
      customOptionFormValues: CartAPI.AddToCartOption[],
      baseProduct: ProductAPI.ProductDetailsResult,
      basePrice: number,
      discountedPrice: number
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
                basePrice,
                option.price ?? 0
              );
              sumOfCustomOptionDiscountedPrice += applyCustomOptionPrice(
                option.priceType ?? "fixed",
                discountedPrice,
                option.price ?? 0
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
                  basePrice,
                  selectedOptionData.price
                );
                sumOfCustomOptionDiscountedPrice += applyCustomOptionPrice(
                  selectedOptionData.priceType,
                  discountedPrice,
                  selectedOptionData.price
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
                    basePrice,
                    selectedOptionData.price
                  );
                  sumOfCustomOptionDiscountedPrice += applyCustomOptionPrice(
                    selectedOptionData.priceType,
                    discountedPrice,
                    selectedOptionData.price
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
      printingMethodFormValues: PrintingMethodFormData[]
    ) => {
      const productPrices = getProductPrices(quantity);
      const { sumOfCustomOptionBasePrice, sumOfCustomOptionDiscountedPrice } =
        calculateCustomOptionPrice(
          customOptionFormValues,
          baseProduct,
          productPrices.basePrice ?? 0,
          productPrices.discountedPrice ?? 0
        );
      const sumOfPrintingMethodPrice = calculatePrintingMethodPrice(
        printingMethodFormValues
      );

      return getFormattedProductPrices({
        basePrice:
          (productPrices.basePrice ?? 0) +
          sumOfCustomOptionBasePrice +
          sumOfPrintingMethodPrice,
        basePriceExclTax:
          (productPrices.basePriceExclTax ?? 0) +
          sumOfCustomOptionBasePrice +
          sumOfPrintingMethodPrice,
        discountedPrice:
          (productPrices.discountedPrice ?? 0) +
          sumOfCustomOptionDiscountedPrice +
          sumOfPrintingMethodPrice,
        discountedPriceExclTax:
          (productPrices.discountedPriceExclTax ?? 0) +
          sumOfCustomOptionDiscountedPrice +
          sumOfPrintingMethodPrice,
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

  return {
    formatPrice,
    getProductPrices,
    getFormattedProductPrices,
    calculateProductPrice,
    applyCustomOptionPrice,
  };
};
