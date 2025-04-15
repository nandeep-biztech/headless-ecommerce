import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { ProductAPI } from "headless-api-wrapper-types";
import { AttributeOptions } from "./QTYDrivenAttribute/QTYDrivenAttribute.types";
import { FieldErrors, useFormContext } from "react-hook-form";
import { ProductFormData } from "headless-ui-components/Cart/CartForm";
import { useEffect } from "react";

const Dropdown = (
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

  const selectedAttributeOption = options?.find(
    (v) => v.id.toString() === selectedValue?.id
  );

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
    <div className="mb-5">
      <DropdownMenu.Root modal={false}>
        <label className="md:text-lg mb-1.5 block" htmlFor="{attribute.label}">
          {attribute.label}
        </label>
        <DropdownMenu.Trigger
          title="Select option"
          className="select-dropdown w-full"
        >
          <div className="flex justify-between items-center">
            <p className="text-lightgray">
              {selectedAttributeOption
                ? selectedAttributeOption.value
                : "Please Select"}
            </p>
            <i className="fa-solid fa-chevron-down text-sm"></i>
          </div>
        </DropdownMenu.Trigger>

        <DropdownMenu.Content
          className="select-dropdown-content scrollbar z-[9999] relative w-full bg-white p-1 rounded-md"
          align="center"
          sideOffset={2}
          style={{ minWidth: "var(--radix-popper-anchor-width)" }}
        >
          {options.map((option) => (
            <DropdownMenu.Item
              key={option.id}
              className={`select-dropdown-item ${
                !selectable[option.label]
                  ? "pointer-events-none opacity-30"
                  : ""
              }`}
              onSelect={() => {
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
            >
              {option.label}
            </DropdownMenu.Item>
          ))}
        </DropdownMenu.Content>
      </DropdownMenu.Root>
      {errorText && <p className="text-error">{errorText}</p>}
    </div>
  );
};

export default Dropdown;
