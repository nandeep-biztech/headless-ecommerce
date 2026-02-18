export interface AttributeOptions {
  id: string;
  label: string;
  optionId: string;
  optionValue: string;
}

export interface SelectedAttribute {
  [key: string]: AttributeOptions | null;
}

export interface Props {
  productSku: string;
}

export interface RecentlyProductData {
  id: string;
  sku: string;
}

export interface ProductFormattedPrices {
  basePrice: string | undefined;
  basePriceExclTax: string | undefined;
  discountedPrice: string | undefined;
  discountedPriceExclTax: string | undefined;
  designItBasePrice: string | undefined;
  designItDiscountedPrice: string | undefined;
}

export interface ProductPrices {
  basePrice: number | undefined;
  basePriceExclTax: number | undefined;
  discountedPrice: number | undefined;
  discountedPriceExclTax: number | undefined;
  designItBasePrice: number | undefined;
  designItDiscountedPrice: number | undefined;
}
