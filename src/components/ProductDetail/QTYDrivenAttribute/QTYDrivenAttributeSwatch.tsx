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
}: QTYDrivenAttributeSwatchProps) => {
  const { setValue, getValues, formState } = useFormContext();
  const { validateAttributes, validateQuantity } = useQtyValidation();
  const { findMatchingVariant } = useQtyAttributeSelection(selectedValues);
  const { calculatePrice } = useQTYAttributePriceCalculation(
    selectedValues,
    customerGroupId
  );
  const errors: FieldErrors<ProductFormData> = formState.errors;
  const errorMessage = errors.attributes?.[attribute.id]?.optionValue?.message;
  const errorText = typeof errorMessage === "string" ? errorMessage : null;
  const attributeSelectionError =
    errors.attributes && Array.isArray(errors.attributes)
      ? errors.attributes.find((item) => item?.message)?.message
      : undefined;

  const handleInputChange = (
    option: SelectedAttributeOption,
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const enteredQty = parseInt(event.target.value, 10);
    setValue(`attributes.${attribute.id}.optionId`, attribute.id);

    const updatedValues = [
      ...Array.from(
        new Set(getValues(`attributes.${attribute.id}.optionValue`) || [])
      ),
    ];
    if (!isNaN(enteredQty)) updatedValues.push(option.id.toString());
    setValue(`attributes.${attribute.id}.optionValue`, updatedValues);

    const previousQty = getValues(`attributes.${attribute.id}.qty`) || {};
    const updatedQty = { ...previousQty, [option.id.toString()]: enteredQty };
    setValue(`attributes.${attribute.id}.qty`, updatedQty);

    validateAttributes(attribute.id, localization);
    validateQuantity(
      attribute.id,
      option.id,
      enteredQty,
      localization,
      findMatchingVariant(option, attribute, configurableProductLinks)
    );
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
          <tbody>
            <tr>
              {options.map((option) => (
                <td
                  key={option.id}
                  className="py-4 px-2 first:ps-0 last:pe-0 leading-7 border-b relative"
                >
                  <div className="relative flex items-center">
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
                      <div className="relative group">
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-error cursor-pointer z-10">
                          <i className="fa-solid fa-triangle-exclamation text-error"></i>
                        </span>

                        <div className="absolute z-50 rounded-sm text-left text-xs bottom-5 right-1 max-w-56 w-max opacity-0 transition-opacity duration-200 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto">
                          <div className="rounded-sm bg-red-500 text-white py-1 px-2 scrollbar max-h-40 overflow-x-auto shadow-lg font-semibold">
                            {
                              errors.attributes[attribute.id]?.qty?.[option.id]
                                ?.message
                            }
                          </div>
                          <div className="absolute -bottom-1.5 right-2 h-0 w-fit border-l-8 border-r-8 border-t-8 border-transparent border-t-red-500"></div>
                        </div>
                      </div>
                    )}
                  </div>

                  <p className="text-lightgray">
                    $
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
      {attributeSelectionError && (
        <p className="text-error w-full">{attributeSelectionError}</p>
      )}
    </div>
  );
};

export default QTYDrivenAttributeSwatch;
