import { useCallback } from "react";
import { toCamelCase } from "@/utils/helpers";
import { ProductAPI } from "headless-api-wrapper-types";
import {
  SelectedAttribute,
  SelectedAttributeOption,
} from "./QTYDrivenAttribute.types";

export const useQtyAttributeSelection = (selectedValues: SelectedAttribute) => {
  const prepareUpdatedValues = useCallback(
    (
      option: SelectedAttributeOption,
      attribute: ProductAPI.ProductAttribute
    ) => ({
      ...selectedValues,
      [attribute.label]: {
        id: option.id.toString(),
        label: option.label,
        optionId: attribute.id.toString(),
        optionValue: option.id.toString(),
      },
    }),
    [selectedValues]
  );

  const createModifiedAttributes = useCallback(
    (updatedValues: SelectedAttribute) => {
      return Object.keys(updatedValues).reduce((acc, key) => {
        if (updatedValues[key]) {
          acc[toCamelCase(key)] = updatedValues[key].id;
        }
        return acc;
      }, {} as { [key: string]: string });
    },
    []
  );

  const allAttributesExist = useCallback(
    (attributes: string[], modifiedAttributes: { [key: string]: string }) =>
      attributes.every((label) => label in modifiedAttributes),
    []
  );

  const matchVariant = (
    configurableProductLinks: ProductAPI.ConfigurableProductLinks[],
    modifiedAttributes: { [key: string]: string }
  ) => {
    return configurableProductLinks.find((configurableProductLink) =>
      Object.keys(modifiedAttributes).every(
        (key) =>
          configurableProductLink[
            key as keyof ProductAPI.ConfigurableProductLinks
          ] === modifiedAttributes[key]
      )
    );
  };

  const findMatchingVariant = useCallback(
    (
      option: SelectedAttributeOption,
      attribute: ProductAPI.ProductAttribute,
      configurableProductLinks: ProductAPI.ConfigurableProductLinks[],
      attributes: string[]
    ) => {
      const updatedValues = prepareUpdatedValues(option, attribute);
      const modifiedAttributes = createModifiedAttributes(updatedValues);

      if (!allAttributesExist(attributes, modifiedAttributes)) return;

      return matchVariant(configurableProductLinks, modifiedAttributes);
    },
    [prepareUpdatedValues, createModifiedAttributes, allAttributesExist]
  );

  return { findMatchingVariant, createModifiedAttributes, matchVariant };
};
