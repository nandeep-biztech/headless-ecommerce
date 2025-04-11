import { toCamelCase } from "@/utils/helpers";
import { ProductAPI } from "headless-api-wrapper-types";
import {
  SelectedAttribute,
  SelectedAttributeOption,
} from "./QTYDrivenAttribute.types";

export const useQtyAttributeSelection = (selectedValues: SelectedAttribute) => {
  const findMatchingVariant = (
    option: SelectedAttributeOption,
    attribute: ProductAPI.ProductAttribute,
    configurableProductLinks: ProductAPI.ConfigurableProductLinks[]
  ) => {
    const updatedValues = {
      ...selectedValues,
      [attribute.label]: {
        id: option.id.toString(),
        label: option.label,
        optionId: attribute.id.toString(),
        optionValue: option.id.toString(),
      },
    };

    const modifiedSelectedAttributes: { [key: string]: string } = {};
    for (const key in updatedValues) {
      if (updatedValues[key]) {
        modifiedSelectedAttributes[toCamelCase(key)] = updatedValues[key].id;
      }
    }

    return configurableProductLinks.find((configurableProductLink) =>
      Object.keys(modifiedSelectedAttributes).every(
        (key) =>
          configurableProductLink[
            key as keyof ProductAPI.ConfigurableProductLinks
          ] === modifiedSelectedAttributes[key]
      )
    );
  };

  return { findMatchingVariant };
};
