import { ProductAPI } from "headless-api-wrapper-types";
import { forwardRef, useImperativeHandle, useState, useEffect } from "react";
import QTYDrivenAttributeSwatch from "./QTYDrivenAttribute/QTYDrivenAttributeSwatch";
import SwatchVisual from "./SwatchVisual";
import TextSwatch from "./TextSwatch";
import Dropdown from "./Dropdown";
import { useFormContext } from "react-hook-form";
import { useQtyValidation } from "./QTYDrivenAttribute/useQtyValidation";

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
  allAttributesSelected: (
    updatedValues: SelectedAttribute,
    selectedVariant?: ProductAPI.ConfigurableProductLinks[]
  ) => void;
  defaultValues?: SelectedAttribute;
  qtyEnabledAttribute?: string;
  localization: {
    selectOptionToViewPrice: string;
    maxQuantityExceeded: string;
    minQuantityRequired: string;
    required: string;
  };
  configurableProductLinks: ProductAPI.ConfigurableProductLinks[];
  customerGroupId: string;
  currentLocale?: string;
  currentCurrency: {
    currencyName: string;
    currencySymbol: string;
    currencyRate: string;
  };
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
      customerGroupId,
      currentLocale,
      currentCurrency,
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

        // Collect matching variants for all selected attributes
        const modifiedSelectedAttributes: { [key: string]: string } = {};
        for (const key in updatedValues) {
          if (updatedValues[key]) {
            modifiedSelectedAttributes[toCamelCase(key)] =
              updatedValues[key].id;
          }
        }

        const matchingVariants = configurableProductLinks.filter((link) =>
          Object.keys(modifiedSelectedAttributes).every(
            (key) =>
              link[key as keyof ProductAPI.ConfigurableProductLinks] ===
              modifiedSelectedAttributes[key]
          )
        );

        if (Object.keys(updatedValues).length === attributes.length) {
          allAttributesSelected(updatedValues, matchingVariants);
          if (qtyEnabledAttribute) clearQtyDrivenAttributeError();
        }
        return updatedValues;
      });
    };

    const { getValues, clearErrors } = useFormContext();
    const { validateAttributes, validateQuantity } = useQtyValidation();

    const attributeLabels = attributes.map((attr) => toCamelCase(attr.label));
    const findMatchingVariant = (
      selectedAttributes: { [key: string]: string },
      configurableProductLinks: ProductAPI.ConfigurableProductLinks[]
    ) => {
      return configurableProductLinks.find((link) =>
        Object.keys(selectedAttributes).every(
          (key) =>
            link[key as keyof ProductAPI.ConfigurableProductLinks] ===
            selectedAttributes[key]
        )
      );
    };

    const clearQtyDrivenAttributeError = () => {
      clearErrors("attributes");
      attributes.forEach((attribute) => {
        if (attribute.id === qtyEnabledAttribute) {
          const currentAttributeQty =
            getValues(`attributes.${attribute.id}.qty`) || [];
          attribute.options.forEach((option) => {
            validateAttributes(attribute.id, localization, option);
            if (currentAttributeQty[option.id]) {
              const modifiedSelectedAttributes: { [key: string]: string } = {};
              for (const key in selectedValues) {
                if (selectedValues[key]) {
                  modifiedSelectedAttributes[toCamelCase(key)] =
                    selectedValues[key].id;
                }
              }

              const matchingVariant = findMatchingVariant(
                modifiedSelectedAttributes,
                configurableProductLinks
              );
              validateQuantity(
                attribute.id,
                option.id,
                currentAttributeQty[option.id],
                localization,
                matchingVariant
              );
            }
          });
        }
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
                  currentLocale={currentLocale}
                  currentCurrency={currentCurrency}
                  attributes={attributeLabels}
                  handleSelect={handleSelect}
                />
              );
            }
            if (attribute.type === "swatch_visual") {
              return SwatchVisual(
                attribute.options,
                attribute,
                handleSelect,
                selectedValues[attribute.label],
                selectableOptions[attribute.label] || {}
              );
            } else if (attribute.type === "text_swatch") {
              return TextSwatch(
                attribute.options,
                attribute,
                handleSelect,
                selectedValues[attribute.label],
                selectableOptions[attribute.label] || {}
              );
            } else if (attribute.type === "select") {
              return Dropdown(
                attribute.options,
                attribute,
                handleSelect,
                selectedValues[attribute.label],
                selectableOptions[attribute.label] || {}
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

export default AttributesSelector;
