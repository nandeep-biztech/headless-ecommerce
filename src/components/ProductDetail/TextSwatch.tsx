import { ProductAPI } from "headless-api-wrapper-types";
import { AttributeOptions } from "./QTYDrivenAttribute/QTYDrivenAttribute.types";
import { FieldErrors, useFormContext } from "react-hook-form";
import { ProductFormData } from "headless-ui-components/Cart/CartForm";
import { useEffect } from "react";

const TextSwatch = (
  options: { id: number; label: string; value: string; products: number[] }[],
  attribute: ProductAPI.ProductAttribute,
  handleSelect: (
    attributeLabel: string,
    selectedOption: AttributeOptions
  ) => void,
  selectedValue: AttributeOptions | null,
  selectable: { [optionLabel: string]: boolean }
) => {
  const { formState, setValue, clearErrors } = useFormContext();
  const errors: FieldErrors<ProductFormData> = formState.errors;
  const errorMessage = errors.attributes?.[attribute.id]?.optionValue?.message;
  const errorText = typeof errorMessage === "string" ? errorMessage : null;

  useEffect(() => {
    if (selectedValue) {
      setValue(
        `attributes.${attribute.id}.optionId`,
        selectedValue.optionId.toString()
      );
      setValue(
        `attributes.${attribute.id}.optionValue`,
        selectedValue.optionValue.toString()
      );
    }
  }, [selectedValue, setValue, attribute.id]);

  return (
    <div
      key={attribute.label}
      className="flex items-center gap-x-2.5 mb-4 md:mb-7 flex-wrap"
    >
      <h4 className="md:text-lg">{attribute.label}:</h4>
      <div className="flex flex-wrap gap-1.5">
        {options.map((option) => (
          <label
            key={option.id}
            aria-label={option.label}
            className="inline-block relative"
          >
            <input
              type="radio"
              name={attribute.label}
              className="hidden peer"
              checked={selectedValue?.id === option.id.toString()}
              onChange={() => {
                handleSelect(attribute.label, {
                  id: option.id.toString(),
                  label: option.label,
                  optionId: attribute.id,
                  optionValue: option.id.toString(),
                });
                setValue(`attributes.${attribute.id}.optionId`, attribute.id);
                setValue(`attributes.${attribute.id}.optionValue`, option.id);
                clearErrors(`attributes.${attribute.id}.optionValue`);
              }}
              disabled={!selectable[option.label]}
            />
            <div
              className={`rounded-md p-1 h-9 min-w-9 cursor-pointer border flex justify-center items-center peer-checked:bg-cyan-700 *:peer-checked:text-white
                ${
                  !selectable[option.label]
                    ? "pointer-events-none opacity-30 relative overflow-hidden after:content-[''] after:absolute after:top-1/2 after:left-0 after:right-0 after:h-px after:bg-zinc-500 after:rotate-45 after:z-2"
                    : ""
                }
              `}
            >
              <span>{option.value}</span>
            </div>
          </label>
        ))}
      </div>
      {errorText && <p className="text-error w-full">{errorText}</p>}
    </div>
  );
};

export default TextSwatch;
