import { useFormContext } from "react-hook-form";
import { ProductAPI } from "headless-api-wrapper-types";
import { SelectedAttributeOption } from "./QTYDrivenAttribute.types";

export const useQtyValidation = () => {
  const { setError, getValues } = useFormContext();

  const validateAttributes = (
    attributeId: string,
    localization: { required: string; selectOptionToViewPrice: string },
    option?: SelectedAttributeOption
  ) => {
    const selectedAttributes = getValues("attributes");
    const errorAttributeIDs = Object.keys(selectedAttributes).filter(
      (id) => id !== attributeId && selectedAttributes[id]?.optionValue === ""
    );

    errorAttributeIDs.forEach((errorID) => {
      setError(`attributes.${errorID}.optionValue`, {
        type: "manual",
        message: localization.required,
      });
    });

    if (errorAttributeIDs.length) {
      setError(`attributes.${attributeId}.qty.${option?.id}`, {
        type: "selectOptionToViewPrice",
        message: localization.selectOptionToViewPrice,
      });
    }
  };

  const validateQuantity = (
    attributeId: string,
    optionId: number,
    enteredQty: number,
    localization: { minQuantityRequired: string; maxQuantityExceeded: string },
    matchingVariant: ProductAPI.ConfigurableProductLinks | undefined
  ) => {
    if (!matchingVariant) return;

    if (enteredQty < matchingVariant.minQty) {
      setError(`attributes.${attributeId}.qty.${optionId}`, {
        type: "manual",
        message: localization.minQuantityRequired.replace(
          "{min}",
          matchingVariant.minQty.toString()
        ),
      });
    } else if (enteredQty > matchingVariant.maxQty) {
      setError(`attributes.${attributeId}.qty.${optionId}`, {
        type: "manual",
        message: localization.maxQuantityExceeded.replace(
          "{max}",
          matchingVariant.maxQty.toString()
        ),
      });
    } else if (enteredQty > matchingVariant.inStockQty) {
      setError(`attributes.${attributeId}.qty.${optionId}`, {
        type: "manual",
        message: `Only ${matchingVariant.inStockQty} items available in stock`,
      });
    }
  };

  return { validateAttributes, validateQuantity };
};
