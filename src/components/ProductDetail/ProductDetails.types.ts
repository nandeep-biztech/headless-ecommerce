export interface ProductFormattedPrices {
  basePrice: string | undefined;
  basePriceExclTax: string | undefined;
  discountedPrice: string | undefined;
  discountedPriceExclTax: string | undefined;
}

export interface ProductPrices {
  basePrice: number | undefined;
  basePriceExclTax: number | undefined;
  discountedPrice: number | undefined;
  discountedPriceExclTax: number | undefined;
}
