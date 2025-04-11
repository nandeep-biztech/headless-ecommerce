import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { ProductAPI } from "headless-api-wrapper-types";
import { forwardRef, useImperativeHandle, useState, useEffect } from "react";
import { FieldErrors, useFormContext } from "react-hook-form";
import { ProductFormData } from "headless-ui-components/Cart/CartForm";
import QTYDrivenAttributeSwatch from "./QTYDrivenAttribute/QTYDrivenAttributeSwatch";

interface AttributeOptions {
  id: string;
  label: string;
  optionId: string;
  optionValue: string;
}

interface SelectedAttribute {
  [key: string]: AttributeOptions | null;
}

interface Props {
  attributes: ProductAPI.ProductAttribute[];
  unavailableVariants: ProductAPI.UnavailableVariants;
  allAttributesSelected: (updatedValues: SelectedAttribute) => void;
  defaultValues?: SelectedAttribute;
  qtyEnabledAttribute?: string;
  localization: {
    selectOptionToViewPrice: string;
    maxQuantityExceeded: string;
    minQuantityRequired: string;
    required: string;
  };
  configurableProductLinks: ProductAPI.ConfigurableProductLinks[];
  customerGroupId: string
}

const toCamelCase = (str: string) => {
  return str
    .replace(/[-\s]+/g, " ") // Remove dashes and replace with space
    .replace(/(?:^\w|[A-Z]|\b\w|\s+)/g, (match, index) =>
      index === 0 ? match.toLowerCase() : match.toUpperCase()
    )
    .replace(/\s+/g, "");
};

const toSnakeCase = (str: string) => {
  return str.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase();
};

const AttributesSelector = forwardRef(
  (
    {
      attributes,
      unavailableVariants,
      allAttributesSelected,
      defaultValues,
      qtyEnabledAttribute,
      localization,
      configurableProductLinks,
      customerGroupId
    }: Props,
    ref
  ) => {
    const [selectedValues, setSelectedValues] = useState<SelectedAttribute>({});
    const [selectableOptions, setSelectableOptions] = useState<{
      [key: string]: { [optionLabel: string]: boolean };
    }>({});
    const resetSelectedValues = () => {
      setSelectedValues({});
    };

    useImperativeHandle(ref, () => ({
      resetSelectedValues,
    }));

    const updateSelectableOptions = (selectedOption: AttributeOptions) => {
      const currentOptionLabel = toCamelCase(selectedOption.label);
      const unavailableOptions = unavailableVariants[currentOptionLabel] || [];
      const newSelectableOptions = { ...selectableOptions };

      Object.keys(unavailableOptions).forEach((key) => {
        const updatedKey = toSnakeCase(key);
        newSelectableOptions[updatedKey] =
          newSelectableOptions[updatedKey] || {};

        updateOptionStates(
          newSelectableOptions,
          updatedKey,
          unavailableOptions[key]
        );
      });

      setSelectableOptions(newSelectableOptions);
    };

    const updateOptionStates = (
      newSelectableOptions: {
        [key: string]: { [optionLabel: string]: boolean };
      },
      updatedKey: string,
      optionValues: string[]
    ) => {
      optionValues.forEach((optionValue) => {
        toggleOptionState(newSelectableOptions, updatedKey, optionValue);
      });
    };

    const toggleOptionState = (
      newSelectableOptions: {
        [key: string]: { [optionLabel: string]: boolean };
      },
      updatedKey: string,
      optionValue: string
    ) => {
      Object.keys(newSelectableOptions[updatedKey]).forEach((option) => {
        newSelectableOptions[updatedKey][option] = true;
        if (
          newSelectableOptions[updatedKey][optionValue] &&
          optionValue === option
        ) {
          newSelectableOptions[updatedKey][optionValue] =
            !newSelectableOptions[updatedKey][optionValue];
        }
      });
    };

    const handleSelect = (
      attributeLabel: string,
      selectedOption: AttributeOptions
    ) => {
      setSelectedValues((prev) => {
        const updatedValues = { ...prev, [attributeLabel]: selectedOption };

        updateSelectableOptions(selectedOption);

        if (Object.keys(updatedValues).length === attributes.length) {
          allAttributesSelected(updatedValues);
        }
        return updatedValues;
      });
    };

    useEffect(() => {
      if (defaultValues && Object.keys(defaultValues).length > 0) {
        setSelectedValues(defaultValues);
        Object.values(defaultValues).forEach((selectedOption) => {
          if (selectedOption) {
            updateSelectableOptions(selectedOption);
          }
        });
        if (Object.keys(defaultValues).length === attributes.length) {
          allAttributesSelected(defaultValues);
        }
      }
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [defaultValues]);

    useEffect(() => {
      const initialSelectableOptions: {
        [key: string]: { [optionLabel: string]: boolean };
      } = {};
      attributes.forEach((attribute) => {
        initialSelectableOptions[attribute.label] = {};
        attribute.options.forEach((option) => {
          initialSelectableOptions[attribute.label][option.label] = true; // Set all options as selectable initially
        });
      });
      setSelectableOptions(initialSelectableOptions);
    }, [attributes]);

    return (
      <>
        {attributes?.map((attribute) => {
          const attributeDisplay = (() => {
            if (qtyEnabledAttribute && qtyEnabledAttribute === attribute.id) {
              return (
                <QTYDrivenAttributeSwatch
                  attribute={attribute}
                  options={attribute.options}
                  selectable={selectableOptions[attribute.label] || {}}
                  localization={localization}
                  configurableProductLinks={configurableProductLinks}
                  selectedValues={selectedValues}
                  customerGroupId={customerGroupId}
                />
              );
            }
            if (attribute.type === "swatch_visual") {
              return SwatchVisual(
                attribute.options,
                attribute,
                handleSelect,
                selectedValues[attribute.label],
                selectableOptions[attribute.label] || {},
                qtyEnabledAttribute
              );
            } else if (attribute.type === "text_swatch") {
              return TextSwatch(
                attribute.options,
                attribute,
                handleSelect,
                selectedValues[attribute.label],
                selectableOptions[attribute.label] || {},
                qtyEnabledAttribute
              );
            } else if (attribute.type === "select") {
              return Dropdown(
                attribute.options,
                attribute,
                handleSelect,
                selectedValues[attribute.label],
                selectableOptions[attribute.label] || {},
                qtyEnabledAttribute
              );
            }
            return null;
          })();

          return <div key={attribute.id}>{attributeDisplay}</div>;
        })}
      </>
    );
  }
);

AttributesSelector.displayName = "AttributesSelector";

const SwatchVisual = (
  options: { id: number; label: string; value: string; products: number[] }[],
  attribute: ProductAPI.ProductAttribute,
  handleSelect: (
    attributeLabel: string,
    selectedOption: AttributeOptions
  ) => void,
  selectedValue: AttributeOptions | null,
  selectable: { [optionLabel: string]: boolean },
  qtyEnabledAttribute?: string
) => {
  const { formState, setValue, trigger } = useFormContext();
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
        {options.map((option) => {
          const spanStyling = (() => {
            if (option.value.startsWith("#")) {
              return {
                backgroundColor: option.value,
              };
            } else {
              return {
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundImage: `url("${option.value}")`,
              };
            }
          })();

          return (
            <label
              key={option.id}
              aria-label={option.label}
              title={option.label}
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

                  if (qtyEnabledAttribute) trigger(`attributes`);
                }}
                disabled={!selectable[option.label]}
              />
              <div
                className={`
                  rounded-full w-9 h-9 min-w-9 cursor-pointer border flex justify-center items-center
                  ${
                    !selectable[option.label]
                      ? "pointer-events-none opacity-30 after:content-[''] after:absolute after:top-1/2 after:left-0 after:right-0 after:h-px after:bg-zinc-500 after:rotate-45 after:z-2"
                      : ""
                  }
                `}
              >
                <span
                  className="rounded-full w-9 h-9 min-w-9 block"
                  style={spanStyling}
                ></span>
              </div>
              <i className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-xl text-white fa-solid fa-check hidden peer-checked:block"></i>
            </label>
          );
        })}
      </div>
      {errorText && <p className="text-error w-full">{errorText}</p>}
    </div>
  );
};

const TextSwatch = (
  options: { id: number; label: string; value: string; products: number[] }[],
  attribute: ProductAPI.ProductAttribute,
  handleSelect: (
    attributeLabel: string,
    selectedOption: AttributeOptions
  ) => void,
  selectedValue: AttributeOptions | null,
  selectable: { [optionLabel: string]: boolean },
  qtyEnabledAttribute?: string
) => {
  const { formState, setValue, trigger } = useFormContext();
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
                if (qtyEnabledAttribute) trigger(`attributes`);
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

const Dropdown = (
  options: { id: number; label: string; value: string; products: number[] }[],
  attribute: ProductAPI.ProductAttribute,
  handleSelect: (
    attributeLabel: string,
    selectedOption: AttributeOptions
  ) => void,
  selectedValue: AttributeOptions | null,
  selectable: { [optionLabel: string]: boolean },
  qtyEnabledAttribute?: string
) => {
  const { formState, setValue, trigger } = useFormContext();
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
                if (qtyEnabledAttribute) trigger(`attributes`);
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

export default AttributesSelector;
