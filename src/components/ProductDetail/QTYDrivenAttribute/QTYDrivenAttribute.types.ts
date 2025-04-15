import { ProductAPI } from "headless-api-wrapper-types";

export interface AttributeOptions {
  id: string;
  label: string;
  optionId: string;
  optionValue: string;
}

export interface SelectedAttribute {
  [key: string]: AttributeOptions | null;
}

export interface SelectedAttributeOption {
  id: number;
  label: string;
  value: string;
  products: number[];
}

export interface QTYDrivenAttributeSwatchProps {
  options: SelectedAttributeOption[];
  attribute: ProductAPI.ProductAttribute;
  selectable: { [optionLabel: string]: boolean };
  localization: {
    selectOptionToViewPrice: string;
    maxQuantityExceeded: string;
    minQuantityRequired: string;
    required: string;
  };
  configurableProductLinks: ProductAPI.ConfigurableProductLinks[];
  selectedValues: SelectedAttribute;
  customerGroupId: string;
  currentLocale?: string;
  currentCurrency: {
    currencyName: string;
    currencySymbol: string;
    currencyRate: string;
  };
  attributes: string[];
  handleSelect: (
    attributeLabel: string,
    selectedOption: AttributeOptions
  ) => void;
}
