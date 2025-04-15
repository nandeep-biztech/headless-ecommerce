import { FieldErrors, useFormContext } from "react-hook-form";
import {
  QTYDrivenAttributeSwatchProps,
  SelectedAttributeOption,
} from "./QTYDrivenAttribute.types";
import { useQtyValidation } from "./useQtyValidation";
import { useQtyAttributeSelection } from "./useQtyAttributeSelection";
import { ProductFormData } from "headless-ui-components/Cart/CartForm";
import { useQTYAttributePriceCalculation } from "./useQTYAttributePriceCalculation";

const QTYDrivenAttributeSwatch = ({
  options,
  attribute,
  selectable,
  localization,
  configurableProductLinks,
  selectedValues,
  customerGroupId,
  currentLocale,
  currentCurrency,
  attributes,
  handleSelect,
}: QTYDrivenAttributeSwatchProps) => {
  const { setValue, getValues, formState, clearErrors } = useFormContext();
  const { validateAttributes, validateQuantity } = useQtyValidation();
  const { findMatchingVariant } = useQtyAttributeSelection(selectedValues);
  const { calculatePrice } = useQTYAttributePriceCalculation(
    selectedValues,
    customerGroupId,
    currentCurrency,
    attributes,
    currentLocale
  );
  const errors: FieldErrors<ProductFormData> = formState.errors;
  const errorMessage = errors.attributes?.[attribute.id]?.optionValue?.message;
  const errorText = typeof errorMessage === "string" ? errorMessage : null;  

  const handleInputChange = (
    option: SelectedAttributeOption,
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const enteredQty = parseInt(event.target.value, 10);
    setValue(`attributes.${attribute.id}.optionId`, attribute.id);

    const currentValues =
      getValues(`attributes.${attribute.id}.optionValue`) || [];
    const updatedValues = Array.from(new Set(currentValues));

    if (!isNaN(enteredQty)) {
      if (!updatedValues.includes(option.id.toString())) {
        updatedValues.push(option.id.toString());
      }
    } else {
      // Remove the option ID if quantity is NaN
      const index = updatedValues.indexOf(option.id.toString());
      if (index > -1) {
        updatedValues.splice(index, 1);
      }
    }

    setValue(`attributes.${attribute.id}.optionValue`, updatedValues);

    const previousQty = getValues(`attributes.${attribute.id}.qty`) || {};
    const updatedQty = { ...previousQty, [option.id.toString()]: enteredQty };
    setValue(`attributes.${attribute.id}.qty`, updatedQty);

    clearErrors(`attributes.${attribute.id}.optionValue`);
    validateAttributes(attribute.id, localization, option);
    const matchingVariant = findMatchingVariant(
      option,
      attribute,
      configurableProductLinks,
      attributes
    );

    const previousProductIds =
      getValues(`attributes.${attribute.id}.productId`) || {};
    const updatedProductIds = {
      ...previousProductIds,
      [option.id.toString()]: matchingVariant?.productId,
    };
    setValue(`attributes.${attribute.id}.productId`, updatedProductIds);

    validateQuantity(
      attribute.id,
      option.id,
      enteredQty,
      localization,
      matchingVariant
    );

    handleSelect(attribute.label, {
      id: option.id.toString(),
      label: option.label,
      optionId: attribute.id,
      optionValue: option.id.toString(),
    });
  };

  return (
    <div className="mb-5">
      <div className="w-full overflow-x-auto">
        <table className="w-full table-auto">
          <thead>
            <tr>
              {options.map((option) => (
                <th
                  key={option.id}
                  className="border-b-2 pb-2 px-2 leading-7 first:ps-0 last:pe-0"
                >
                  <p className="font-bold uppercase text-left whitespace-nowrap">
                    {option.label}
                  </p>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="align-top">
            <tr>
              {options.map((option) => (
                <td
                  key={option.id}
                  className="py-4 px-2 first:ps-0 last:pe-0 leading-7 border-b relative"
                >
                  <div className="relative">
                    <input
                      id={option.label}
                      className="relative z-[1] w-full min-w-24 mb-1 h-11 rounded-full border focus:border-primary outline-none px-4 py-2 pr-10"
                      type="text"
                      name={option.label}
                      onChange={(event) => handleInputChange(option, event)}
                      disabled={!selectable[option.label]}
                      autoComplete="off"
                    />

                    {errors.attributes?.[attribute.id]?.qty?.[option.id] && (
                      <p className="text-sm text-error">
                        {
                          errors.attributes[attribute.id]?.qty?.[option.id]
                            ?.message
                        }
                      </p>
                    )}
                  </div>

                  <p className="text-lightgray">
                    {calculatePrice(
                      attribute,
                      option,
                      configurableProductLinks
                    )}
                  </p>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
      {errorText && <p className="text-error w-full">{errorText}</p>}
    </div>
  );
};

export default QTYDrivenAttributeSwatch;
